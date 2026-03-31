import { TonClient, JettonMaster } from '@ton/ton';
import { Address } from '@ton/core';
import type { ChainConfig } from '@/types';

export async function fetchTonTokenSupply(chain: ChainConfig): Promise<string> {
  const client = new TonClient({
    endpoint: chain.rpcUrl,
    apiKey: process.env.TONCENTER_API_KEY || undefined,
  });
  const master = client.open(JettonMaster.create(Address.parse(chain.tokenAddress)));
  const data = await master.getJettonData();

  const divisor = BigInt(10 ** chain.decimals);
  const whole = data.totalSupply / divisor;
  const remainder = data.totalSupply % divisor;
  const decimal = remainder.toString().padStart(chain.decimals, '0');

  return `${whole}.${decimal}`;
}
