'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useMounted } from '@/hooks/useMounted';
import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatSupply, formatNumber, formatCompact } from '@/lib/format';
import type { ChainSupply } from '@/types';

const CHAIN_COLORS: Record<string, string> = {
  ethereum: '#627EEA',
  bnb: '#F0B90B',
  'arbitrum-xaut0': '#28A0F0',
  'avalanche-xaut0': '#E84142',
  'celo-xaut0': '#FCFF52',
  'hyperevm-xaut0': '#00E676',
  'ink-xaut0': '#7C3AED',
  'polygon-xaut0': '#8247E5',
  'solana-xaut0': '#9945FF',
  'monad-xaut0': '#836EF9',
  'plasma-xaut0': '#0052FF',
  'ton-xaut0': '#0098EA',
};

const FALLBACK_COLORS = [
  '#6366F1', '#EC4899', '#14B8A6', '#F59E0B', '#8B5CF6',
  '#EF4444', '#10B981', '#3B82F6', '#F97316',
];

interface SupplyPieChartProps {
  chains: ChainSupply[];
  totalOz: string;
  goldPriceUsd: string;
}

export function SupplyPieChart({ chains, totalOz, goldPriceUsd }: SupplyPieChartProps) {
  const mounted = useMounted();
  const { unit } = useUnit();

  const sorted = [...chains].sort(
    (a, b) => parseFloat(b.netSupply) - parseFloat(a.netSupply)
  );

  const data = sorted.map((chain) => ({
    name: chain.chainName,
    value: parseFloat(chain.netSupply),
    chainId: chain.chainId,
  }));

  const converted = convertOz(totalOz, unit, goldPriceUsd);
  const formatted = formatCompact(converted, unit);

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
      <h2 className="mb-4 text-center text-sm font-medium text-[var(--color-text-secondary)]">
        XAUT per chain
      </h2>
      <div className="relative mx-auto h-75 w-full max-w-100">
        {mounted && <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              fontSize={14}
              cy="50%"
              innerRadius="45%"
              outerRadius="85%"
              paddingAngle={1}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, i) => (
                <Cell
                  key={entry.chainId}
                  fill={CHAIN_COLORS[entry.chainId] || FALLBACK_COLORS[i % FALLBACK_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              content={({ payload }) => {
                if (!payload?.length) return null;
                const item = payload[0];
                const oz = item.value as number;
                const pct = ((oz / parseFloat(totalOz)) * 100).toFixed(2);
                const display = convertOz(String(oz), unit, goldPriceUsd);
                return (
                  <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] px-3 py-2 text-xs shadow-lg">
                    <p className="font-medium text-[var(--color-text-primary)]">{item.name}</p>
                    <p className="text-[var(--color-text-secondary)]">
                      {formatNumber(display, unit === 'usd' ? 0 : 2)} ({pct}%)
                    </p>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-base sm:text-lg font-bold text-[var(--color-text-primary)]">
            {formatted}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">issued</p>
        </div>
      </div>
    </div>
  );
}
