import { createPublicClient, http, parseAbi, formatUnits } from 'viem';
import { COINGECKO_PRICE_URL, CHAINLINK_XAU_USD_ORACLE } from '@/config/constants';
import type { GoldPrice } from '@/types';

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
