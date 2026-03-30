'use client';

import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatCompact } from '@/lib/format';
import { UnitToggle } from './UnitToggle';

interface SupplyHeroProps {
  totalOz: string;
  goldPriceUsd: string;
  updatedAt: string;
}

export function SupplyHero({ totalOz, goldPriceUsd, updatedAt }: SupplyHeroProps) {
  const { unit } = useUnit();
  const converted = convertOz(totalOz, unit, goldPriceUsd);
  const formatted = formatCompact(converted, unit);
  const asOfLabel = formatAsOf(updatedAt);

  return (
    <div className="text-center">
      {/*<p className="mb-2 text-sm text-[var(--color-text-secondary)]">Current Supply</p>*/}
      <p className="text-6xl sm:text-7xl font-extrabold tracking-tighter text-[var(--color-text-primary)] sm:text-nowrap">
        {formatted}
      </p>
      <p className="mt-2 text-base text-[var(--color-text-secondary)] uppercase">issued</p>
      <p className="mt-1 text-xs text-[var(--color-text-secondary)] opacity-60">
        {asOfLabel}
      </p>
      <div className="mt-4 flex items-center justify-center">
        <UnitToggle />
      </div>
    </div>
  );
}

function formatAsOf(isoDate: string): string {
  const date = new Date(isoDate);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `as of ${day} ${month} ${year}, ${hours}:${minutes} ${ampm}`;
}
