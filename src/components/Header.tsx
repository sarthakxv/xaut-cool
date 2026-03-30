import { Suspense } from 'react';
import { NavPills } from './NavPills';
import { GoldPriceBanner } from './GoldPriceBanner';
import PixelGoldBars from './assets/PixelGoldBars';

export function Header() {
  return (
    <header className="pt-6">
      <NavPills />

      <div className="mt-8 flex items-center justify-center gap-3 sm:gap-4 px-4">
        <PixelGoldBars />
        <span className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--color-text-primary)]">
          xaut.cool
        </span>
      </div>

      <div className="mt-4 flex justify-center">
        <Suspense
          fallback={
            <span className="text-sm text-[var(--color-text-secondary)]">
              Gold: --
            </span>
          }
        >
          <GoldPriceBanner />
        </Suspense>
      </div>
    </header>
  );
}
