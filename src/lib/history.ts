type Page<T> = { data: T[] | null; error: { message: string } | null; count?: number | null };

// Supabase caps each response (1000 rows by default), so fetch the remaining pages too.
export async function fetchAllRows<T>(
  query: (from: number, to: number) => PromiseLike<Page<T>>
): Promise<T[]> {
  const check = (page: Page<T>) => {
    if (page.error) throw new Error(page.error.message);
    return page.data ?? [];
  };
  const first = await query(0, 999);
  const rows = check(first);
  const size = rows.length; // the server's cap may be lower than what we asked for
  if (!size) return rows;
  const starts: number[] = [];
  for (let from = size; from < (first.count ?? 0); from += size) starts.push(from);
  const rest = await Promise.all(starts.map(async (from) => check(await query(from, from + size - 1))));
  return rows.concat(...rest);
}

// shortcut: every row is fetched, then thinned for the client; aggregate in SQL if pages get slow.
export function thin<T>(points: T[], max = 300): T[] {
  const step = Math.ceil(points.length / max);
  if (step <= 1) return points;
  return points.filter((_, i) => (points.length - 1 - i) % step === 0);
}
