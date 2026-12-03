'use client';

import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatSupply } from '@/lib/format';
import type { ChainSupply } from '@/types';

interface Props {
  supply: ChainSupply;
  goldPriceUsd: string;
}

export function ChainSupplyDisplay({ supply, goldPriceUsd }: Props) {
  const { unit } = useUnit();

  const rows = [
    { label: 'Total Supply', value: supply.totalSupply },
    ...(parseFloat(supply.treasury) > 0
      ? [{ label: 'Treasury', value: `-${supply.treasury}` }]
      : []),
    { label: 'Net Supply', value: supply.netSupply },
    ...(parseFloat(supply.bridgeLocked) > 0
      ? [{ label: 'Bridge Locked', value: supply.bridgeLocked }]
      : []),
  ];

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="text-sm text-[var(--color-text-secondary)]">{row.label}</span>
            <span className="ml-auto whitespace-nowrap font-medium text-[var(--color-text-primary)]">
              {row.value.startsWith('-') ? '−' : ''}
              {formatSupply(convertOz(row.value.replace('-', ''), unit, goldPriceUsd), unit)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
