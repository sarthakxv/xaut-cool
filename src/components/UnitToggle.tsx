'use client';

import { useUnit } from '@/hooks/useUnit';
import { UNIT_LABELS } from '@/lib/units';

export function UnitToggle() {
  const { unit, setUnit, units } = useUnit();

  return (
    <div className="inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-0.5">
      {units.map((u) => (
        <button
          key={u}
          onClick={() => setUnit(u)}
          className={`relative min-w-11 rounded-full px-3 py-1 after:absolute after:inset-x-0 after:-inset-y-2 text-sm font-medium transition-colors ${
            unit === u
              ? 'bg-[var(--color-gold-accent)] text-[var(--color-bg-primary)]'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
          aria-label={`Show supply in ${UNIT_LABELS[u]}`}
        >
          {UNIT_LABELS[u]}
        </button>
      ))}
    </div>
  );
}
