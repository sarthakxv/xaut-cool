import type { Unit } from '@/types';

export function formatAsOf(isoDate: string): string {
  const date = new Date(isoDate);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `as of ${day} ${month} ${year}, ${hours}:${minutes} ${ampm}`;
}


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

export function formatCompact(value: string, unit: Unit): string {
  const num = parseFloat(value);
  if (isNaN(num)) return '0';

  const abs = Math.abs(num);
  let scaled: number;
  let suffix: string;

  if (abs >= 1e12) {
    scaled = num / 1e12;
    suffix = 'T';
  } else if (abs >= 1e9) {
    scaled = num / 1e9;
    suffix = 'B';
  } else if (abs >= 1e6) {
    scaled = num / 1e6;
    suffix = 'M';
  } else if (abs >= 1e3) {
    scaled = num / 1e3;
    suffix = 'K';
  } else {
    scaled = num;
    suffix = '';
  }

  const formatted = scaled.toFixed(2);
  if (unit === 'usd') return `$${formatted}${suffix}`;
  return `${formatted}${suffix} ${unit}`;
}

export function formatCompactParts(
  value: string,
  unit: Unit,
): { number: string; unit: string } {
  const num = parseFloat(value);
  if (isNaN(num)) return { number: '0', unit: '' };

  const abs = Math.abs(num);
  let scaled: number;
  let suffix: string;

  if (abs >= 1e12) {
    scaled = num / 1e12;
    suffix = 'T';
  } else if (abs >= 1e9) {
    scaled = num / 1e9;
    suffix = 'B';
  } else if (abs >= 1e6) {
    scaled = num / 1e6;
    suffix = 'M';
  } else if (abs >= 1e3) {
    scaled = num / 1e3;
    suffix = 'K';
  } else {
    scaled = num;
    suffix = '';
  }

  const formatted = scaled.toFixed(2);
  if (unit === 'usd') return { number: `$${formatted}${suffix}`, unit: '' };
  return { number: `${formatted}${suffix}`, unit };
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
