export type ChainType = 'native' | 'bridged';
export type ChainFamily = 'evm' | 'solana' | 'ton';
export type Unit = 'oz' | 'g' | 'scudo' | 'usd';

export interface ChainConfig {
  id: string;
  name: string;
  type: ChainType;
  family: ChainFamily;
  chainId?: number;
  tokenAddress: string;
  decimals: number;
  rpcUrl: string;
  rpcFallback?: string;
  icon: string;
  explorerUrl: string;
  oftAddress?: string;
  treasuryAddresses?: string[];
}

export interface ChainSupply {
  chainId: string;
  chainName: string;
  chainType: ChainType;
  totalSupply: string;
  treasury: string;
  netSupply: string;
  bridgeLocked: string;
  percentage: number;
  updatedAt: string;
}

export interface SupplySnapshot {
  total: string;
  totalBridged: string;
  chains: ChainSupply[];
  goldPriceUsd: string;
  updatedAt: string;
}

export interface SupplyDeltas {
  '1h': { amount: string; percentage: number } | null;
  '24h': { amount: string; percentage: number } | null;
  '7d': { amount: string; percentage: number } | null;
  '30d': { amount: string; percentage: number } | null;
}

export interface GoldPrice {
  priceUsd: string;
  source: 'coingecko' | 'chainlink';
  updatedAt: string;
}

export interface HistoricalDataPoint {
  recordedAt: string;
  netSupply: string;
  goldPriceUsd?: string;
}
