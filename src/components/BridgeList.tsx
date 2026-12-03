'use client';

import Link from 'next/link';
import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatSupply } from '@/lib/format';
import { ChainIcon } from './ChainIcon';
import type { ChainSupply } from '@/types';

interface BridgeListProps {
  bridgedChains: ChainSupply[];
  lockAmount: string;
  goldPriceUsd: string;
}

export function BridgeList({ bridgedChains, lockAmount, goldPriceUsd }: BridgeListProps) {
  const { unit } = useUnit();

  const sorted = [...bridgedChains].sort(
    (a, b) => parseFloat(b.netSupply) - parseFloat(a.netSupply)
  );

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
        <p className="text-sm text-[var(--color-text-secondary)]">
          Total XAUT locked in LayerZero OAdapter
        </p>
        <p className="mt-1 text-xl font-bold text-[var(--color-gold-accent)]">
          {formatSupply(convertOz(lockAmount, unit, goldPriceUsd), unit)}
        </p>
      </div>

      <div className="space-y-3">
        {sorted.map((chain) => (
          <Link
            key={chain.chainId}
            href={`/${chain.chainId}`}
            className="flex flex-wrap items-center justify-between gap-x-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 transition-colors hover:border-[var(--color-gold-accent)]/30"
          >
            <div className="flex items-center gap-3">
              <ChainIcon chainId={chain.chainId} name={chain.chainName} />
              <div>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {chain.chainName}
                </p>
                <p className="text-xs text-[var(--color-text-secondary)]">XAUT0</p>
              </div>
            </div>
            <p className="ml-auto whitespace-nowrap font-medium text-[var(--color-text-primary)]">
              {formatSupply(convertOz(chain.netSupply, unit, goldPriceUsd), unit)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
