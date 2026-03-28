import { getTotalSupplyHistory } from '@/lib/supabase';
import { SupplyChart } from '@/components/SupplyChart';

export const dynamic = 'force-dynamic';

export default async function ChartsPage() {
  const [data1h, data24h, data7d, data30d] = await Promise.all([
    getTotalSupplyHistory(1),
    getTotalSupplyHistory(24),
    getTotalSupplyHistory(24 * 7),
    getTotalSupplyHistory(24 * 30),
  ]);

  const chartData = {
    '1h': data1h,
    '24h': data24h,
    '7d': data7d,
    '30d': data30d,
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Supply History</h1>
      <SupplyChart data={chartData} />
    </div>
  );
}
