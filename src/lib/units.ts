import type { Unit } from '@/types';

const GRAMS_PER_OUNCE = 31.1035;
const SCUDO_PER_OUNCE = 1000;

export function convertOz(oz: string, unit: Unit, goldPriceUsd?: string): string {
  const value = parseFloat(oz);
  if (isNaN(value)) return '0';

  switch (unit) {
    case 'oz':
      return oz;
    case 'g': {
      const result = value * GRAMS_PER_OUNCE;
      return parseFloat(result.toFixed(5)).toString();
    }
    case 'scudo': {
      const result = value * SCUDO_PER_OUNCE;
      return parseFloat(result.toFixed(5)).toString();
    }
    case 'usd': {
      if (!goldPriceUsd) return oz;
      const price = parseFloat(goldPriceUsd);
      if (isNaN(price)) return oz;
      const result = value * price;
      return parseFloat(result.toFixed(2)).toString();
    }
  }
}

export function convertToOz(value: string, unit: Unit, goldPriceUsd?: string): string {
  const num = parseFloat(value);
  if (isNaN(num)) return '0';

  switch (unit) {
    case 'oz':
      return value;
    case 'g':
      return parseFloat((num / GRAMS_PER_OUNCE).toFixed(6)).toString();
    case 'scudo':
      return parseFloat((num / SCUDO_PER_OUNCE).toFixed(6)).toString();
    case 'usd': {
      if (!goldPriceUsd) return value;
      const price = parseFloat(goldPriceUsd);
      if (isNaN(price) || price === 0) return value;
      return parseFloat((num / price).toFixed(6)).toString();
    }
  }
}

export const UNIT_LABELS: Record<Unit, string> = {
  oz: 'oz',
  g: 'g',
  scudo: 'scudo',
  usd: 'USD',
};

export const UNIT_NAMES: Record<Unit, string> = {
  oz: 'Troy Ounces',
  g: 'Grams',
  scudo: 'Scudo',
  usd: 'US Dollars',
};
