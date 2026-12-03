'use client';

import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatCompact } from '@/lib/format';
import type { SupplyDeltas, Unit } from '@/types';

interface DeltaCardsProps {
  deltas: SupplyDeltas;
  goldPriceUsd: string;
}

const LABELS: Record<string, string> = {
  '30d': '30d',
  '7d': '7d',
  '24h': '24h',
  '1h': '1h',
};

export function DeltaCards({ deltas, goldPriceUsd }: DeltaCardsProps) {
  const { unit } = useUnit();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {(['30d', '7d', '24h', '1h'] as const).map((tf) => {
        const delta = deltas[tf];
        return (
          <div
            key={tf}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-3 text-center"
          >
            <p className="text-xs font-medium text-[var(--color-text-secondary)]">
              {LABELS[tf]}
            </p>
            {delta ? (
              <>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    delta.percentage > 0
                      ? 'text-emerald-500'
                      : delta.percentage < 0
                        ? 'text-red-500'
                        : 'text-[var(--color-text-primary)]'
                  }`}
                >
                  {formatPercentage(delta.percentage)}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                  {formatDeltaAmount(delta.amount, unit, goldPriceUsd)}
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">--</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function formatPercentage(pct: number): string {
  if (pct === 0) return '0.00%';
  if (pct > 0 && pct < 0.01) return '+<0.01%';
  if (pct < 0 && pct > -0.01) return '-<0.01%';
  return `${pct > 0 ? '+' : ''}${pct.toFixed(2)}%`;
}

function formatDeltaAmount(amountOz: string, unit: Unit, goldPriceUsd: string): string {
  const converted = convertOz(amountOz, unit, goldPriceUsd);
  const num = parseFloat(converted);
  if (num === 0 || isNaN(num)) return '0';
  const sign = num > 0 ? '+' : '';
  return `${sign}${formatCompact(converted, unit)}`;
}
