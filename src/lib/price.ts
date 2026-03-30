import { createPublicClient, http, parseAbi, formatUnits } from 'viem';
import { COINGECKO_PRICE_URL, COINGECKO_MARKET_URL, CHAINLINK_XAU_USD_ORACLE } from '@/config/constants';
import type { GoldPrice, SupplyDeltas } from '@/types';

const CHAINLINK_ABI = parseAbi([
  'function latestRoundData() view returns (uint80 roundId, int256 answer, uint256 startedAt, uint256 updatedAt, uint80 answeredInRound)',
]);

export async function fetchGoldPrice(): Promise<GoldPrice> {
  // Try CoinGecko first
  try {
    const res = await fetch(COINGECKO_PRICE_URL, {
      headers: process.env.COINGECKO_API_KEY
        ? { 'x-cg-demo-api-key': process.env.COINGECKO_API_KEY }
        : {},
      signal: AbortSignal.timeout(10000),
    });

    if (res.ok) {
      const json = await res.json();
      const price = json?.['tether-gold']?.usd;
      if (price && typeof price === 'number') {
        return {
          priceUsd: price.toString(),
          source: 'coingecko',
          updatedAt: new Date().toISOString(),
        };
      }
    }
  } catch {
    // Fall through to Chainlink
  }

  // Fallback: Chainlink XAU/USD oracle on Ethereum
  const client = createPublicClient({
    transport: http(
      process.env.ALCHEMY_API_KEY
        ? `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
        : 'https://eth.llamarpc.com'
    ),
  });

  const [, answer] = await client.readContract({
    address: CHAINLINK_XAU_USD_ORACLE as `0x${string}`,
    abi: CHAINLINK_ABI,
    functionName: 'latestRoundData',
  });

  const priceUsd = formatUnits(answer, 8);

  return {
    priceUsd,
    source: 'chainlink',
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Fetch XAUT price change deltas from CoinGecko market data.
 * Used as fallback when our DB doesn't have enough historical snapshots.
 */
export async function fetchXautPriceDeltas(): Promise<SupplyDeltas | null> {
  try {
    const res = await fetch(COINGECKO_MARKET_URL, {
      headers: process.env.COINGECKO_API_KEY
        ? { 'x-cg-demo-api-key': process.env.COINGECKO_API_KEY }
        : {},
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      console.error('[fetchXautPriceDeltas] CoinGecko responded with status:', res.status);
      return null;
    }

    const json = await res.json();
    const md = json?.market_data;
    if (!md) {
      console.error('[fetchXautPriceDeltas] No market_data in response');
      return null;
    }

    const currentPrice = md.current_price?.usd;
    if (!currentPrice || typeof currentPrice !== 'number') {
      console.error('[fetchXautPriceDeltas] No current_price.usd:', md.current_price);
      return null;
    }

    function toDelta(pct: unknown): { amount: string; percentage: number } | null {
      if (typeof pct !== 'number') return null;
      // Convert price change to oz: (price * pct%) / price ≈ pct/100 oz
      // This round-trips correctly through formatDeltaAmount's oz→unit conversion
      const amountOz = (currentPrice * (pct / 100)) / currentPrice;
      return {
        amount: parseFloat(amountOz.toFixed(6)).toString(),
        percentage: parseFloat(pct.toFixed(4)),
      };
    }

    return {
      '1h': toDelta(md.price_change_percentage_1h_in_currency?.usd),
      '24h': toDelta(md.price_change_percentage_24h),
      '7d': toDelta(md.price_change_percentage_7d),
      '30d': toDelta(md.price_change_percentage_30d),
    };
  } catch {
    return null;
  }
}
