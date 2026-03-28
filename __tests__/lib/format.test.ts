import { describe, it, expect } from 'vitest';
import { formatNumber, formatSupply, formatDelta, formatGoldPrice } from '@/lib/format';

describe('formatNumber', () => {
  it('formats with commas', () => {
    expect(formatNumber('246812.34')).toBe('246,812.34');
  });
  it('formats large numbers', () => {
    expect(formatNumber('7676373.98')).toBe('7,676,373.98');
  });
  it('handles zero', () => {
    expect(formatNumber('0')).toBe('0');
  });
});

describe('formatSupply', () => {
  it('formats oz with unit suffix', () => {
    expect(formatSupply('246812.34', 'oz')).toBe('246,812.34 oz');
  });
  it('formats grams with unit suffix', () => {
    expect(formatSupply('7676373.98', 'g')).toBe('7,676,373.98 g');
  });
  it('formats USD with dollar sign', () => {
    expect(formatSupply('750881234', 'usd')).toBe('$750,881,234');
  });
  it('formats scudo', () => {
    expect(formatSupply('246812340', 'scudo')).toBe('246,812,340 scudo');
  });
});

describe('formatDelta', () => {
  it('formats positive delta with +', () => {
    expect(formatDelta('2961', 1.2)).toBe('+2,961 (+1.20%)');
  });
  it('formats negative delta with -', () => {
    expect(formatDelta('-500', -0.3)).toBe('-500 (-0.30%)');
  });
  it('formats zero delta', () => {
    expect(formatDelta('0', 0)).toBe('0 (0.00%)');
  });
});

describe('formatGoldPrice', () => {
  it('formats gold price as USD', () => {
    expect(formatGoldPrice('3042.17')).toBe('$3,042.17');
  });
});
