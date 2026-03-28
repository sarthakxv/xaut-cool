import { createPublicClient, http, parseAbi, formatUnits } from 'viem';
import type { ChainConfig } from '@/types';

const ERC20_ABI = parseAbi([
  'function totalSupply() view returns (uint256)',
  'function balanceOf(address) view returns (uint256)',
]);

function getClient(chain: ChainConfig) {
  return createPublicClient({
    transport: http(chain.rpcUrl),
  });
}

function getFallbackClient(chain: ChainConfig) {
  if (!chain.rpcFallback) return null;
  return createPublicClient({
    transport: http(chain.rpcFallback),
  });
}

export async function fetchTotalSupply(chain: ChainConfig): Promise<string> {
  const client = getClient(chain);
  try {
    const raw = await client.readContract({
      address: chain.tokenAddress as `0x${string}`,
      abi: ERC20_ABI,
      functionName: 'totalSupply',
    });
    return formatUnits(raw, chain.decimals);
  } catch (err) {
    const fallback = getFallbackClient(chain);
    if (!fallback) throw err;
    const raw = await fallback.readContract({
      address: chain.tokenAddress as `0x${string}`,
      abi: ERC20_ABI,
      functionName: 'totalSupply',
    });
    return formatUnits(raw, chain.decimals);
  }
}

export async function fetchBalanceOf(
  chain: ChainConfig,
  holder: string
): Promise<string> {
  const client = getClient(chain);
  try {
    const raw = await client.readContract({
      address: chain.tokenAddress as `0x${string}`,
      abi: ERC20_ABI,
      functionName: 'balanceOf',
      args: [holder as `0x${string}`],
    });
    return formatUnits(raw, chain.decimals);
  } catch (err) {
    const fallback = getFallbackClient(chain);
    if (!fallback) throw err;
    const raw = await fallback.readContract({
      address: chain.tokenAddress as `0x${string}`,
      abi: ERC20_ABI,
      functionName: 'balanceOf',
      args: [holder as `0x${string}`],
    });
    return formatUnits(raw, chain.decimals);
  }
}

export async function fetchBridgeLocked(
  chain: ChainConfig,
  lockContract: string
): Promise<string> {
  return fetchBalanceOf(chain, lockContract);
}
