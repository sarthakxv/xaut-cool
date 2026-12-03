'use client';

import Link from 'next/link';
import { useUnit } from '@/hooks/useUnit';
import { convertOz } from '@/lib/units';
import { formatSupply } from '@/lib/format';
import { ChainIcon } from './ChainIcon';
import type { ChainSupply } from '@/types';

interface ChainRowProps {
  chain: ChainSupply;
  goldPriceUsd: string;
}

export function ChainRow({ chain, goldPriceUsd }: ChainRowProps) {
  const { unit } = useUnit();
  const converted = convertOz(chain.netSupply, unit, goldPriceUsd);
  const formatted = formatSupply(converted, unit);

  return (
    <Link
      href={`/${chain.chainId}`}
      className="flex flex-wrap items-center justify-between gap-x-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 transition-colors hover:border-[var(--color-gold-accent)]/30"
    >
      <div className="flex items-center gap-3">
        <ChainIcon chainId={chain.chainId} name={chain.chainName} />
        <div>
          <p className="font-medium text-base sm:text-xl text-[var(--color-text-primary)]">
            {chain.chainName}
          </p>
          {chain.chainType === 'bridged' && (
            <p className="text-xs text-[var(--color-text-secondary)]">XAUT0</p>
          )}
        </div>
      </div>
      <div className="ml-auto text-right">
        <p className="whitespace-nowrap font-medium text-[var(--color-text-primary)]">{formatted}</p>
        {chain.percentage > 0 && (
          <p className="text-xs text-[var(--color-text-secondary)]">
            {chain.percentage.toFixed(1)}%
          </p>
        )}
      </div>
    </Link>
  );
}
