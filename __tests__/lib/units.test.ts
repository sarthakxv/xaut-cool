import { describe, it, expect } from 'vitest';
import { convertOz, convertToOz } from '@/lib/units';

describe('convertOz', () => {
  it('oz to oz is identity', () => {
    expect(convertOz('100', 'oz')).toBe('100');
  });
  it('oz to grams multiplies by 31.1035', () => {
    expect(convertOz('1', 'g')).toBe('31.1035');
  });
  it('oz to grams with large number', () => {
    expect(convertOz('246812.34', 'g')).toBe('7676727.61719');
  });
  it('oz to scudo multiplies by 1000', () => {
    expect(convertOz('1', 'scudo')).toBe('1000');
  });
  it('oz to scudo with decimals', () => {
    expect(convertOz('246.5', 'scudo')).toBe('246500');
  });
  it('oz to usd uses provided price', () => {
    expect(convertOz('100', 'usd', '3042.17')).toBe('304217');
  });
  it('oz to usd without price returns oz', () => {
    expect(convertOz('100', 'usd')).toBe('100');
  });
});

describe('convertToOz', () => {
  it('grams to oz', () => {
    expect(convertToOz('31.1035', 'g')).toBe('1');
  });
  it('scudo to oz', () => {
    expect(convertToOz('1000', 'scudo')).toBe('1');
  });
});
