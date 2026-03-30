export const XAUT_DECIMALS = 6;
export const GRAMS_PER_OUNCE = 31.1035;
export const SCUDO_PER_OUNCE = 1000;
export const TETHER_TREASURY = '0x5754284f345afc66a98fbb0a0afe71e0f007b949';
export const XAUT0_LOCK_CONTRACT = '0xb9c2321BB7D0Db468f570D10A424d1Cc8EFd696C';
export const POLL_INTERVAL_MS = 5 * 60 * 1000;
export const COINGECKO_PRICE_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=tether-gold&vs_currencies=usd';
export const COINGECKO_MARKET_URL = 'https://api.coingecko.com/api/v3/coins/tether-gold?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false';
export const CHAINLINK_XAU_USD_ORACLE = '0x214eD9Da11D2fbe465a6fc601a91E62EbEc1a0D6';
export const REDIS_KEYS = {
  latest: 'xaut:latest',
  chain: (id: string) => `xaut:chain:${id}`,
  goldPrice: 'xaut:gold_price',
  deltas: 'xaut:deltas',
} as const;
export const TIMEFRAMES = ['1h', '24h', '7d', '30d'] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];
