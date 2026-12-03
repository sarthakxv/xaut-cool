'use client';

import { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useMounted } from '@/hooks/useMounted';
import { formatNumber } from '@/lib/format';

interface DataPoint {
  recordedAt: string;
  netSupply: string;
}

interface SupplyChartProps {
  data: Record<string, DataPoint[]>;
}

const TIMEFRAME_LABELS: Record<string, string> = {
  '1h': '1H',
  '24h': '24H',
  '7d': '7D',
  '30d': '30D',
};

export function SupplyChart({ data }: SupplyChartProps) {
  const mounted = useMounted();
  const [timeframe, setTimeframe] = useState<string>('7d');
  const chartData = (data[timeframe] ?? []).map((d) => ({
    time: new Date(d.recordedAt).getTime(),
    supply: parseFloat(d.netSupply),
  }));

  return (
    <div className="space-y-4">
      <div className="flex gap-1">
        {Object.entries(TIMEFRAME_LABELS).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTimeframe(key)}
            className={`min-w-11 rounded-lg px-3 py-3 sm:py-1.5 text-sm font-medium transition-colors ${
              timeframe === key
                ? 'bg-[var(--color-gold-accent)] text-[var(--color-bg-primary)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="h-80 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
        {chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-[var(--color-text-secondary)]">
            No data available for this timeframe yet.
          </div>
        ) : mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="chartGoldGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-gold-accent)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="var(--color-gold-accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
                vertical={false}
              />
              <XAxis
                dataKey="time"
                type="number"
                domain={['auto', 'auto']}
                tickFormatter={(ts) => {
                  const d = new Date(ts);
                  if (timeframe === '1h' || timeframe === '24h') {
                    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                  }
                  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                }}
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
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
                labelFormatter={(ts) => new Date(Number(ts)).toLocaleString()}
                formatter={(value) => [formatNumber(String(value ?? 0)) + ' oz', 'Total Supply']}
              />
              <Area
                type="monotone"
                dataKey="supply"
                stroke="var(--color-gold-accent)"
                fill="url(#chartGoldGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : null}
      </div>
    </div>
  );
}
