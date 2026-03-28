import { readGoldPrice } from '@/lib/redis';
import { formatGoldPrice } from '@/lib/format';

export async function GoldPriceBanner() {
  const goldPrice = await readGoldPrice();

  if (!goldPrice) {
    return (
      <span className="text-sm text-[var(--color-text-secondary)]">
        Gold: --
      </span>
    );
  }

  return (
    <span className="text-sm text-[var(--color-text-secondary)]">
      Gold:{' '}
      <span className="font-medium text-[var(--color-gold-accent)]">
        {formatGoldPrice(goldPrice.priceUsd)}/oz
      </span>
    </span>
  );
}
