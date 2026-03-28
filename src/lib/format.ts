import type { Unit } from '@/types';

export function formatNumber(value: string, maxDecimals = 2): string {
  const num = parseFloat(value);
  if (isNaN(num)) return '0';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export function formatSupply(value: string, unit: Unit): string {
  if (unit === 'usd') {
    return `$${formatNumber(value, 0)}`;
  }
  return `${formatNumber(value)} ${unit}`;
}

export function formatDelta(amount: string, percentage: number): string {
  const num = parseFloat(amount);
  if (isNaN(num)) return '0 (0.00%)';
  const sign = num > 0 ? '+' : '';
  const formattedAmount = `${sign}${formatNumber(amount)}`;
  const formattedPct = `${sign}${percentage.toFixed(2)}%`;
  return `${formattedAmount} (${formattedPct})`;
}

export function formatGoldPrice(priceUsd: string): string {
  return `$${formatNumber(priceUsd)}`;
}

export function shortenAddress(address: string, chars = 4): string {
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}
