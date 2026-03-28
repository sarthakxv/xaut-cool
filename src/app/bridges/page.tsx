import { readLatestSupply } from '@/lib/redis';
import { BridgeList } from '@/components/BridgeList';

export const dynamic = 'force-dynamic';

export default async function BridgesPage() {
  const snapshot = await readLatestSupply();

  if (!snapshot) {
    return (
      <div className="py-20 text-center text-[var(--color-text-secondary)]">
        Bridge data is being fetched. Check back in a few minutes.
      </div>
    );
  }

  const bridgedChains = snapshot.chains.filter((c) => c.chainType === 'bridged');
  const ethereumChain = snapshot.chains.find((c) => c.chainId === 'ethereum');
  const lockAmount = ethereumChain?.bridgeLocked ?? '0';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Bridges</h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          XAUT0 — Tether Gold bridged via LayerZero OFT
        </p>
      </div>
      <BridgeList
        bridgedChains={bridgedChains}
        lockAmount={lockAmount}
        goldPriceUsd={snapshot.goldPriceUsd}
      />
    </div>
  );
}
