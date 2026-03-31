import { NextResponse } from 'next/server';
import { CHAINS } from '@/config/chains';
import { XAUT0_LOCK_CONTRACT } from '@/config/constants';
import { fetchTotalSupply, fetchBalanceOf, fetchBridgeLocked } from '@/lib/rpc/evm';
import { fetchSolanaTokenSupply } from '@/lib/rpc/solana';
import { fetchTonTokenSupply } from '@/lib/rpc/ton';
import { fetchGoldPrice, fetchXautPriceDeltas } from '@/lib/price';
import { computeNetSupply, computeTotal, computeDelta } from '@/lib/supply';
import { insertSupplySnapshots, insertGoldPrice, getSupplyAt } from '@/lib/supabase';
import {
  writeLatestSupply,
  writeChainSupply,
  writeGoldPrice,
  writeDeltas,
} from '@/lib/redis';
import { verifyQStashSignature } from '@/lib/qstash';
import type { ChainConfig, ChainSupply, GoldPrice, SupplySnapshot, SupplyDeltas } from '@/types';

export const dynamic = 'force-dynamic';

async function fetchChainSupply(
  chain: ChainConfig
): Promise<{ totalSupply: string; treasuryBalances: string[] }> {
  let totalSupply: string;

  if (chain.family === 'solana') {
    totalSupply = await fetchSolanaTokenSupply(chain);
  } else if (chain.family === 'ton') {
    totalSupply = await fetchTonTokenSupply(chain);
  } else {
    totalSupply = await fetchTotalSupply(chain);
  }

  const treasuryBalances: string[] = [];
  if (chain.treasuryAddresses && chain.family === 'evm') {
    for (const addr of chain.treasuryAddresses) {
      const bal = await fetchBalanceOf(chain, addr);
      treasuryBalances.push(bal);
    }
  }

  return { totalSupply, treasuryBalances };
}

export async function POST(request: Request) {
  // Verify QStash signature (skip in development)
  if (process.env.NODE_ENV === 'production') {
    const isValid = await verifyQStashSignature(request);
    if (!isValid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const errors: string[] = [];
  const chainSupplies: ChainSupply[] = [];

  // 1. Fetch supply from all chains in parallel
  const results = await Promise.allSettled(
    CHAINS.map(async (chain) => {
      const { totalSupply, treasuryBalances } = await fetchChainSupply(chain);
      const netSupply = computeNetSupply(totalSupply, treasuryBalances, chain.type);
      return {
        chain,
        totalSupply,
        treasuryBalances,
        netSupply,
      };
    })
  );

  // 2. Fetch bridge locked amount on Ethereum
  let bridgeLocked = '0';
  const ethereumChain = CHAINS.find((c) => c.id === 'ethereum');
  if (ethereumChain) {
    try {
      bridgeLocked = await fetchBridgeLocked(ethereumChain, XAUT0_LOCK_CONTRACT);
    } catch (err) {
      errors.push(`bridge_locked: ${err}`);
    }
  }

  // 3. Process results
  for (const result of results) {
    if (result.status === 'rejected') {
      errors.push(`chain fetch failed: ${result.reason}`);
      continue;
    }

    const { chain, totalSupply, treasuryBalances, netSupply } = result.value;

    chainSupplies.push({
      chainId: chain.id,
      chainName: chain.name,
      chainType: chain.type,
      totalSupply,
      treasury: treasuryBalances.reduce((s, b) => (parseFloat(s) + parseFloat(b)).toString(), '0'),
      netSupply,
      bridgeLocked: chain.id === 'ethereum' ? bridgeLocked : '0',
      percentage: 0,
      updatedAt: new Date().toISOString(),
    });
  }

  // If ALL chains failed, don't overwrite anything
  if (chainSupplies.length === 0) {
    console.error('All chain fetches failed:', errors);
    return NextResponse.json({ error: 'All RPCs failed', details: errors }, { status: 500 });
  }

  // 4. Compute total and percentages
  const total = computeTotal(
    chainSupplies.map((c) => ({ netSupply: c.netSupply, chainType: c.chainType }))
  );
  const totalBridged = chainSupplies
    .filter((c) => c.chainType === 'bridged')
    .reduce((sum, c) => sum + parseFloat(c.netSupply), 0)
    .toString();

  const totalNum = parseFloat(total);
  for (const chain of chainSupplies) {
    if (chain.chainType === 'native' && totalNum > 0) {
      chain.percentage = parseFloat(
        ((parseFloat(chain.netSupply) / totalNum) * 100).toFixed(2)
      );
    }
  }

  // 5. Fetch gold price
  let goldPrice: GoldPrice = { priceUsd: '0', source: 'coingecko', updatedAt: new Date().toISOString() };
  try {
    goldPrice = await fetchGoldPrice();
  } catch (err) {
    errors.push(`gold_price: ${err}`);
  }

  // 6. Compute deltas (DB first, CoinGecko price data as fallback)
  const [past1h, past24h, past7d, past30d, cgDeltas] = await Promise.all([
    getSupplyAt(1),
    getSupplyAt(24),
    getSupplyAt(24 * 7),
    getSupplyAt(24 * 30),
    fetchXautPriceDeltas().catch((err) => {
      errors.push(`coingecko_deltas: ${err}`);
      return null;
    }),
  ]);

  console.log('[poll-supply] DB snapshots:', { past1h, past24h, past7d, past30d });
  console.log('[poll-supply] CoinGecko deltas:', JSON.stringify(cgDeltas));

  const deltas: SupplyDeltas = {
    '1h': computeDelta(total, past1h) ?? cgDeltas?.['1h'] ?? null,
    '24h': computeDelta(total, past24h) ?? cgDeltas?.['24h'] ?? null,
    '7d': computeDelta(total, past7d) ?? cgDeltas?.['7d'] ?? null,
    '30d': computeDelta(total, past30d) ?? cgDeltas?.['30d'] ?? null,
  };

  console.log('[poll-supply] Final deltas:', JSON.stringify(deltas));

  // 7. Build snapshot
  const snapshot: SupplySnapshot = {
    total,
    totalBridged,
    chains: chainSupplies,
    goldPriceUsd: goldPrice.priceUsd,
    updatedAt: new Date().toISOString(),
  };

  // 8. Write to Supabase
  try {
    await insertSupplySnapshots(
      chainSupplies.map((c) => ({
        chain_id: c.chainId,
        chain_type: c.chainType,
        total_supply: c.totalSupply,
        treasury: c.treasury,
        net_supply: c.netSupply,
        bridge_locked: c.bridgeLocked,
      }))
    );
    await insertGoldPrice(goldPrice.priceUsd, goldPrice.source);
  } catch (err) {
    errors.push(`supabase: ${err}`);
  }

  // 9. Write to Redis
  try {
    await Promise.all([
      writeLatestSupply(snapshot),
      writeGoldPrice(goldPrice),
      writeDeltas(deltas),
      ...chainSupplies.map((c) => writeChainSupply(c)),
    ]);
  } catch (err) {
    errors.push(`redis: ${err}`);
  }

  return NextResponse.json({
    success: true,
    total,
    totalBridged,
    chainsPolled: chainSupplies.length,
    goldPriceUsd: goldPrice.priceUsd,
    deltas,
    deltaSources: {
      '1h': past1h !== null ? 'db' : cgDeltas?.['1h'] ? 'coingecko' : 'none',
      '24h': past24h !== null ? 'db' : cgDeltas?.['24h'] ? 'coingecko' : 'none',
      '7d': past7d !== null ? 'db' : cgDeltas?.['7d'] ? 'coingecko' : 'none',
      '30d': past30d !== null ? 'db' : cgDeltas?.['30d'] ? 'coingecko' : 'none',
    },
    errors: errors.length > 0 ? errors : undefined,
  });
}

export { POST as GET };
