import { Redis } from '@upstash/redis';
import { REDIS_KEYS } from '@/config/constants';
import type { SupplySnapshot, ChainSupply, GoldPrice, SupplyDeltas } from '@/types';

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const TTL_SECONDS = 600;

// Write (used by poller)

export async function writeLatestSupply(snapshot: SupplySnapshot) {
  await redis.set(REDIS_KEYS.latest, JSON.stringify(snapshot), { ex: TTL_SECONDS });
}

export async function writeChainSupply(chain: ChainSupply) {
  await redis.set(REDIS_KEYS.chain(chain.chainId), JSON.stringify(chain), {
    ex: TTL_SECONDS,
  });
}

export async function writeGoldPrice(price: GoldPrice) {
  await redis.set(REDIS_KEYS.goldPrice, JSON.stringify(price), { ex: TTL_SECONDS });
}

export async function writeDeltas(deltas: SupplyDeltas) {
  await redis.set(REDIS_KEYS.deltas, JSON.stringify(deltas), { ex: TTL_SECONDS });
}

// Read (used by frontend)

export async function readLatestSupply(): Promise<SupplySnapshot | null> {
  const data = await redis.get<string>(REDIS_KEYS.latest);
  if (!data) return null;
  return typeof data === 'string' ? JSON.parse(data) : data;
}

export async function readChainSupply(chainId: string): Promise<ChainSupply | null> {
  const data = await redis.get<string>(REDIS_KEYS.chain(chainId));
  if (!data) return null;
  return typeof data === 'string' ? JSON.parse(data) : data;
}

export async function readGoldPrice(): Promise<GoldPrice | null> {
  const data = await redis.get<string>(REDIS_KEYS.goldPrice);
  if (!data) return null;
  return typeof data === 'string' ? JSON.parse(data) : data;
}

export async function readDeltas(): Promise<SupplyDeltas | null> {
  const data = await redis.get<string>(REDIS_KEYS.deltas);
  if (!data) return null;
  return typeof data === 'string' ? JSON.parse(data) : data;
}
