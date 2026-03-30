'use client';

import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatAsOf, formatCompact } from '@/lib/format';
import { UnitToggle } from './UnitToggle';
import PixelGoldBars from './assets/PixelGoldBars';
import GoldBanner from './GoldBanner';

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
      <GoldBanner goldPriceUsd={goldPriceUsd} />
      <p className="mb-2 text-sm text-[var(--color-text-secondary)]">Current Supply</p>
      <p className="text-7xl sm:text-9xl font-bold tracking-tighter text-[var(--color-text-primary] sm:text-nowrap">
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
