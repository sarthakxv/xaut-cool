import { createClient } from '@supabase/supabase-js';
import { fetchAllRows, thin } from './history';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Write operations (used by poller)

export async function insertSupplySnapshots(
  snapshots: {
    chain_id: string;
    chain_type: string;
    total_supply: string;
    treasury: string;
    net_supply: string;
    bridge_locked: string;
  }[]
) {
  const { error } = await supabase.from('supply_snapshots').insert(snapshots);
  if (error) throw new Error(`Failed to insert supply snapshots: ${error.message}`);
}

export async function insertGoldPrice(priceUsd: string, source: string) {
  const { error } = await supabase
    .from('gold_price_history')
    .insert({ price_usd: priceUsd, source });
  if (error) throw new Error(`Failed to insert gold price: ${error.message}`);
}

// Read operations (used by frontend)

export async function getLatestSnapshots() {
  const { data, error } = await supabase
    .from('supply_snapshots')
    .select('*')
    .order('recorded_at', { ascending: false });

  if (error) throw new Error(`Failed to fetch snapshots: ${error.message}`);

  const seen = new Set<string>();
  return (data ?? []).filter((row) => {
    if (seen.has(row.chain_id)) return false;
    seen.add(row.chain_id);
    return true;
  });
}

export async function getSupplyAt(hoursAgo: number) {
  const targetTime = new Date(Date.now() - hoursAgo * 60 * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('supply_snapshots')
    .select('chain_id, net_supply')
    .eq('chain_type', 'native')
    .lte('recorded_at', targetTime)
    .order('recorded_at', { ascending: false })
    .limit(20);

  if (error || !data || data.length === 0) return null;

  const seen = new Set<string>();
  let total = 0;
  for (const row of data) {
    if (seen.has(row.chain_id)) continue;
    seen.add(row.chain_id);
    total += parseFloat(row.net_supply);
  }
  return total;
}

export async function getChainHistory(chainId: string, hoursBack: number) {
  const since = new Date(Date.now() - hoursBack * 60 * 60 * 1000).toISOString();

  const rows = await fetchAllRows((from, to) =>
    supabase
      .from('supply_snapshots')
      .select('net_supply, recorded_at', { count: 'exact' })
      .eq('chain_id', chainId)
      .gte('recorded_at', since)
      .order('recorded_at', { ascending: true })
      .order('id', { ascending: true })
      .range(from, to)
  );
  return thin(rows);
}

export async function getTotalSupplyHistory(hoursBack: number) {
  const since = new Date(Date.now() - hoursBack * 60 * 60 * 1000).toISOString();

  const rows = await fetchAllRows((from, to) =>
    supabase
      .from('supply_snapshots')
      .select('chain_id, chain_type, net_supply, recorded_at', { count: 'exact' })
      .eq('chain_type', 'native')
      .gte('recorded_at', since)
      .order('recorded_at', { ascending: true })
      .order('id', { ascending: true })
      .range(from, to)
  );

  const byTime = new Map<string, number>();
  for (const row of rows) {
    const ts = new Date(row.recorded_at);
    ts.setMinutes(Math.round(ts.getMinutes() / 5) * 5, 0, 0);
    const key = ts.toISOString();
    byTime.set(key, (byTime.get(key) ?? 0) + parseFloat(row.net_supply));
  }

  return thin(
    Array.from(byTime.entries()).map(([recordedAt, netSupply]) => ({
      recordedAt,
      netSupply: netSupply.toString(),
    }))
  );
}
