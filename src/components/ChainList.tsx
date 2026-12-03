'use client';

import { useState } from 'react';
import { ChainRow } from './ChainRow';
import type { ChainSupply } from '@/types';

interface ChainListProps {
  chains: ChainSupply[];
  goldPriceUsd: string;
}

export function ChainList({ chains, goldPriceUsd }: ChainListProps) {
  const [showBridged, setShowBridged] = useState(true);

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
          <div className="flex items-center gap-2 py-2">
            <div className="h-px flex-1 bg-[var(--color-border)]" />
            <span className="text-sm text-[var(--color-text-secondary)]">
              Bridged XAUT0 ({bridgedChains.length})
            </span>
            <button
              onClick={() => setShowBridged(!showBridged)}
              role="switch"
              aria-checked={showBridged}
              aria-label="Toggle bridged XAUT0 chains"
              className={`relative after:absolute after:-inset-3 inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                showBridged ? 'bg-[var(--color-gold-accent)]' : 'bg-[var(--color-border)]'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                  showBridged ? 'translate-x-4.5' : 'translate-x-0.5'
                }`}
              />
            </button>
            <div className="h-px flex-1 bg-[var(--color-border)]" />
          </div>

          {showBridged &&
            bridgedChains.map((chain) => (
              <ChainRow key={chain.chainId} chain={chain} goldPriceUsd={goldPriceUsd} />
            ))}
        </>
      )}
    </div>
  );
}
