import { Connection, PublicKey } from '@solana/web3.js';
import type { ChainConfig } from '@/types';

export async function fetchSolanaTokenSupply(chain: ChainConfig): Promise<string> {
  const connection = new Connection(chain.rpcUrl, 'confirmed');
  const mintPubkey = new PublicKey(chain.tokenAddress);

  const supplyResponse = await connection.getTokenSupply(mintPubkey);
  const { amount, decimals } = supplyResponse.value;

  const divisor = Math.pow(10, decimals);
  const supply = parseInt(amount, 10) / divisor;

  return supply.toString();
}
