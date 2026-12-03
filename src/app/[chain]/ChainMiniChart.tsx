'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useMounted } from '@/hooks/useMounted';
import { formatNumber } from '@/lib/format';

interface DataPoint {
  net_supply: string;
  recorded_at: string;
}

export function ChainMiniChart({ data }: { data: DataPoint[] }) {
  const mounted = useMounted();
  const chartData = data.map((d) => ({
    time: new Date(d.recorded_at).getTime(),
    supply: parseFloat(d.net_supply),
  }));

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
      <h2 className="mb-3 text-sm font-medium text-[var(--color-text-secondary)]">
        Supply (7d)
      </h2>
      <div className="h-48">
        {mounted && <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-gold-accent)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--color-gold-accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              type="number"
              domain={['auto', 'auto']}
              tickFormatter={(ts) =>
                new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              }
              tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={['auto', 'auto']}
              tickFormatter={(v) => formatNumber(v.toString(), 0)}
              tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
              width={70}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelFormatter={(ts) => new Date(Number(ts)).toLocaleString()}
              formatter={(value) => [formatNumber(String(value ?? 0)) + ' oz', 'Supply']}
            />
            <Area
              type="monotone"
              dataKey="supply"
              stroke="var(--color-gold-accent)"
              fill="url(#goldGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>}
      </div>
    </div>
  );
}
