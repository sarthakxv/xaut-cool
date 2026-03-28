import { describe, it, expect } from 'vitest';
import { computeNetSupply, computeTotal, computePercentages } from '@/lib/supply';

describe('computeNetSupply', () => {
  it('native chain: subtracts treasury from totalSupply', () => {
    expect(computeNetSupply('700000', ['148148.45', '21080.31'], 'native')).toBe(
      '530771.24'
    );
  });
  it('bridged chain: net = totalSupply (no treasury)', () => {
    expect(computeNetSupply('3705.29', [], 'bridged')).toBe('3705.29');
  });
  it('handles zero treasury', () => {
    expect(computeNetSupply('1000', [], 'native')).toBe('1000');
  });
});

describe('computeTotal', () => {
  it('sums only native chain supplies', () => {
    const chains = [
      { netSupply: '530771.24', chainType: 'native' as const },
      { netSupply: '10000', chainType: 'native' as const },
      { netSupply: '3705.29', chainType: 'bridged' as const },
    ];
    expect(computeTotal(chains)).toBe('540771.24');
  });
  it('returns 0 with no chains', () => {
    expect(computeTotal([])).toBe('0');
  });
});

describe('computePercentages', () => {
  it('computes correct percentages', () => {
    const result = computePercentages(
      [
        { id: 'a', netSupply: '75' },
        { id: 'b', netSupply: '25' },
      ],
      '100'
    );
    expect(result).toEqual({ a: 75, b: 25 });
  });
  it('handles zero total', () => {
    const result = computePercentages([{ id: 'a', netSupply: '0' }], '0');
    expect(result).toEqual({ a: 0 });
  });
});
