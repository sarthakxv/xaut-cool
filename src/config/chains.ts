import type { ChainConfig } from '@/types';
import { TETHER_TREASURY, XAUT0_LOCK_CONTRACT } from './constants';

const ALCHEMY_KEY = process.env.ALCHEMY_API_KEY ?? '';
const HELIUS_KEY = process.env.HELIUS_API_KEY?.startsWith('placeholder') ? '' : (process.env.HELIUS_API_KEY ?? '');


export const CHAINS: ChainConfig[] = [
  // Native XAUT
  {
    id: 'ethereum',
    name: 'Ethereum',
    type: 'native',
    family: 'evm',
    chainId: 1,
    tokenAddress: '0x68749665FF8D2d112Fa859AA293F07A622782F38',
    decimals: 6,
    rpcUrl: `https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_KEY}`,
    rpcFallback: 'https://eth.llamarpc.com',
    icon: '/icons/ethereum.svg',
    explorerUrl: 'https://etherscan.io',
    oftAddress: XAUT0_LOCK_CONTRACT,
    treasuryAddresses: [TETHER_TREASURY],
  },
  {
    id: 'bnb',
    name: 'BNB Chain',
    type: 'native',
    family: 'evm',
    chainId: 56,
    tokenAddress: '0x21cAef8A43163Eea865baeE23b9C2E327696A3bf',
    decimals: 6,
    rpcUrl: 'https://bsc-dataseed.binance.org',
    rpcFallback: 'https://bsc-dataseed1.defibit.io',
    icon: '/icons/bnb.svg',
    explorerUrl: 'https://bscscan.com',
    treasuryAddresses: [],
  },
  // XAUT0 Bridged (LayerZero OFT)
  {
    id: 'arbitrum-xaut0',
    name: 'Arbitrum',
    type: 'bridged',
    family: 'evm',
    chainId: 42161,
    tokenAddress: '0x40461291347e1eCbb09499F3371D3f17f10d7159',
    decimals: 6,
    rpcUrl: `https://arb-mainnet.g.alchemy.com/v2/${ALCHEMY_KEY}`,
    rpcFallback: 'https://arb1.arbitrum.io/rpc',
    icon: '/icons/arbitrum.svg',
    explorerUrl: 'https://arbiscan.io',
    oftAddress: '0xf40542a7B66AD7C68C459EE3679635D2fDB6dF39',
  },
  {
    id: 'avalanche-xaut0',
    name: 'Avalanche',
    type: 'bridged',
    family: 'evm',
    chainId: 43114,
    tokenAddress: '0x2775d5105276781B4b85bA6eA6a6653bEeD1dd32',
    decimals: 6,
    rpcUrl: 'https://api.avax.network/ext/bc/C/rpc',
    icon: '/icons/avalanche.svg',
    explorerUrl: 'https://snowtrace.io',
    oftAddress: '0x7E7866bc840aFf9f517a49AfDbfC9e7C7Aba9a68',
  },
  {
    id: 'celo-xaut0',
    name: 'Celo',
    type: 'bridged',
    family: 'evm',
    chainId: 42220,
    tokenAddress: '0xaf37E8B6C9ED7f6318979f56Fc287d76c30847ff',
    decimals: 6,
    rpcUrl: 'https://forno.celo.org',
    icon: '/icons/celo.svg',
    explorerUrl: 'https://celoscan.io',
    oftAddress: '0x21caef8a43163eea865baee23b9c2e327696a3bf',
  },
  {
    id: 'hyperevm-xaut0',
    name: 'HyperEVM',
    type: 'bridged',
    family: 'evm',
    chainId: 999,
    tokenAddress: '0xf4D9235269a96aaDaFc9aDAe454a0618eBE37949',
    decimals: 6,
    rpcUrl: 'https://rpc.hyperliquid.xyz/evm',
    icon: '/icons/hyperevm.svg',
    explorerUrl: 'https://explorer.hyperliquid.xyz',
    oftAddress: '0x4E41cfc3F3B19E29E323D2c36F8f202a1e151dAF',
  },
  {
    id: 'ink-xaut0',
    name: 'Ink',
    type: 'bridged',
    family: 'evm',
    chainId: 57073,
    tokenAddress: '0xF50258D3c1dd88946C567920B986A12e65b50dAc',
    decimals: 6,
    rpcUrl: 'https://rpc-gel.inkonchain.com',
    icon: '/icons/ink.svg',
    explorerUrl: 'https://explorer.inkonchain.com',
    oftAddress: '0xA1bE1572B4beef24f812EfDc58bdc41D56a0dAB2',
  },
  {
    id: 'polygon-xaut0',
    name: 'Polygon',
    type: 'bridged',
    family: 'evm',
    chainId: 137,
    tokenAddress: '0xF1815bd50389c46847f0Bda824eC8da914045D14',
    decimals: 6,
    rpcUrl: 'https://polygon-mainnet.g.alchemy.com/v2/' + ALCHEMY_KEY,
    rpcFallback: 'https://polygon-bor-rpc.publicnode.com',
    icon: '/icons/polygon.svg',
    explorerUrl: 'https://polygonscan.com',
    oftAddress: '0x5421Cf4288d8007D3c43AC4246eaFCe5b049e352',
  },
  {
    id: 'solana-xaut0',
    name: 'Solana',
    type: 'bridged',
    family: 'solana',
    tokenAddress: 'AymATz4TCL9sWNEEV9Kvyz45CHVhDZ6kUgjTJPzLpU9P',
    decimals: 6,
    rpcUrl: HELIUS_KEY
      ? `https://mainnet.helius-rpc.com/?api-key=${HELIUS_KEY}`
      : 'https://api.mainnet-beta.solana.com',
    icon: '/icons/solana.svg',
    explorerUrl: 'https://solscan.io',
    oftAddress: 'XWxJJE6Dq8EgdnhMWYU587f7St4HJuWbBHPstV2GtKR',
  },
  {
    id: 'monad-xaut0',
    name: 'Monad',
    type: 'bridged',
    family: 'evm',
    chainId: 143,
    tokenAddress: '0x01bff41798a0bcf287b996046ca68b395dbc1071',
    decimals: 6,
    rpcUrl: 'https://rpc.monad.xyz',
    icon: '/icons/monad.svg',
    explorerUrl: 'https://monadscan.com',
  },
  {
    id: 'plasma-xaut0',
    name: 'Plasma',
    type: 'bridged',
    family: 'evm',
    chainId: 9745,
    tokenAddress: '0x1B64B9025EEbb9A6239575dF9Ea4b9Ac46D4d193',
    decimals: 6,
    rpcUrl: 'https://rpc.plasma.to',
    icon: '/icons/plasma.svg',
    explorerUrl: 'https://plasmascan.to',
  },
  {
    id: 'ton-xaut0',
    name: 'TON',
    type: 'bridged',
    family: 'ton',
    tokenAddress: 'EQA1R_LuQCLHlMgOo1S4G7Y7W1cd0FrAkbA10Zq7rddKxi9k',
    decimals: 6,
    rpcUrl: 'https://toncenter.com/api/v2/jsonRPC',
    icon: '/icons/ton.svg',
    explorerUrl: 'https://tonviewer.com',
  },
];

export const NATIVE_CHAINS = CHAINS.filter((c) => c.type === 'native');
export const BRIDGED_CHAINS = CHAINS.filter((c) => c.type === 'bridged');
export const EVM_CHAINS = CHAINS.filter((c) => c.family === 'evm');
export const SOLANA_CHAINS = CHAINS.filter((c) => c.family === 'solana');
export const TON_CHAINS = CHAINS.filter((c) => c.family === 'ton');

export function getChain(id: string): ChainConfig | undefined {
  return CHAINS.find((c) => c.id === id);
}
