import { readLatestSupply, readDeltas } from '@/lib/redis';
import { SupplyHero } from '@/components/SupplyHero';
import { DeltaCards } from '@/components/DeltaCards';
import { ChainList } from '@/components/ChainList';
import { SupplyPieChart } from '@/components/SupplyPieChart';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [snapshot, deltas] = await Promise.all([readLatestSupply(), readDeltas()]);

  if (!snapshot) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-gold-accent)]">xaut.cool</h1>
        <p className="mt-4 text-[var(--color-text-secondary)]">
          Supply data is being fetched. Check back in a few minutes.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SupplyHero
        totalOz={snapshot.total}
        goldPriceUsd={snapshot.goldPriceUsd}
        updatedAt={snapshot.updatedAt}
      />

      {deltas && (
        <DeltaCards deltas={deltas} goldPriceUsd={snapshot.goldPriceUsd} />
      )}

      <ChainList chains={snapshot.chains} goldPriceUsd={snapshot.goldPriceUsd} />

      <SupplyPieChart
        chains={snapshot.chains}
        totalOz={snapshot.total}
        goldPriceUsd={snapshot.goldPriceUsd}
      />
    </div>
  );
}
