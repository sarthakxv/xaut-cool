'use client';

import { useState } from 'react';
import { ChainRow } from './ChainRow';
import type { ChainSupply } from '@/types';

interface ChainListProps {
  chains: ChainSupply[];
  goldPriceUsd: string;
}

export function ChainList({ chains, goldPriceUsd }: ChainListProps) {
  const [showBridged, setShowBridged] = useState(false);

  const nativeChains = chains
    .filter((c) => c.chainType === 'native')
    .sort((a, b) => parseFloat(b.netSupply) - parseFloat(a.netSupply));

  const bridgedChains = chains
    .filter((c) => c.chainType === 'bridged')
    .sort((a, b) => parseFloat(b.netSupply) - parseFloat(a.netSupply));

  return (
    <div className="space-y-3">
      {nativeChains.map((chain) => (
        <ChainRow key={chain.chainId} chain={chain} goldPriceUsd={goldPriceUsd} />
      ))}

      {bridgedChains.length > 0 && (
        <>
          <button
            onClick={() => setShowBridged(!showBridged)}
            className="flex w-full items-center gap-2 py-2 text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            <div className="h-px flex-1 bg-[var(--color-border)]" />
            <span>{showBridged ? 'Hide' : 'Show'} Bridged XAUT0 ({bridgedChains.length})</span>
            <div className="h-px flex-1 bg-[var(--color-border)]" />
          </button>

          {showBridged &&
            bridgedChains.map((chain) => (
              <ChainRow key={chain.chainId} chain={chain} goldPriceUsd={goldPriceUsd} />
            ))}
        </>
      )}
    </div>
  );
}
