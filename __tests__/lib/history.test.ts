import { describe, it, expect } from 'vitest';
import { fetchAllRows, thin } from '@/lib/history';

const all = Array.from({ length: 2500 }, (_, i) => i);

describe('fetchAllRows', () => {
  it('collects every page in order, even with a lower server cap', async () => {
    for (const cap of [1000, 400]) {
      const rows = await fetchAllRows(async (from, to) => ({
        data: all.slice(from, Math.min(to + 1, from + cap)),
        error: null,
        count: all.length,
      }));
      expect(rows).toEqual(all);
    }
  });
  it('throws when a later page fails', async () => {
    await expect(
      fetchAllRows(async (from) => ({
        data: all.slice(from, from + 1000),
        error: from ? { message: 'boom' } : null,
        count: all.length,
      }))
    ).rejects.toThrow('boom');
  });
});

describe('thin', () => {
  it('limits points and keeps the newest', () => {
    const out = thin(all);
    expect(out.length).toBeLessThanOrEqual(300);
    expect(out.at(-1)).toBe(2499);
  });
  it('leaves short series alone', () => {
    expect(thin([1, 2])).toEqual([1, 2]);
  });
});
