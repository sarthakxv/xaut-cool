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
  const timeAgo = getTimeAgo(updatedAt);

  return (
    <div className="text-center">
      {/*<p className="mb-2 text-sm text-[var(--color-text-secondary)]">Current Supply</p>*/}
      <p className="text-6xl font-extrabold tracking-tighter text-[var(--color-text-primary)] sm:text-8xl">
        {formatted}
      </p>
      <p className="mt-2 text-base text-[var(--color-text-secondary)] uppercase">issued</p>
      <div className="mt-4 flex flex-col items-center justify-center gap-4">
        <UnitToggle />
        <span className="text-xs text-[var(--color-text-secondary)] opacity-60">
          Updated {timeAgo}
        </span>
      </div>
    </div>
  );
}

function getTimeAgo(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}
