import PixelGoldBars from "./assets/PixelGoldBars";
import { formatGoldPrice } from "@/lib/format";

interface GoldBannerProps {
  goldPriceUsd: string;
}

export default function GoldBanner({ goldPriceUsd }: GoldBannerProps) {
  return (
    <div className="mb-8 flex flex-col">
      <div className="flex items-center justify-center gap-3 sm:gap-4 px-4">
        <PixelGoldBars />
        <span className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--color-text-primary)]">
          xaut.cool
        </span>
      </div>
      <div className="mt-4 flex justify-center">
        <span className="text-sm text-[var(--color-text-secondary)]">
          Gold:{' '}
          <span className="font-medium text-[var(--color-gold-accent)]">
            {formatGoldPrice(goldPriceUsd)}/oz
          </span>
        </span>
      </div>
    </div>
  )
}
