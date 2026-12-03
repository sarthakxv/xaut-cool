'use client';

import { createContext, useContext, useSyncExternalStore, useCallback } from 'react';
import type { Unit } from '@/types';
import type { ReactNode } from 'react';
import { createElement } from 'react';

const STORAGE_KEY = 'xaut-unit-preference';
const UNITS: Unit[] = ['usd', 'oz', 'g', 'scudo'];
const DEFAULT_UNIT: Unit = 'usd';

// localStorage is the store; same-tab writes notify `listeners`, other tabs fire 'storage'.
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onChange);
  };
}

function getStoredUnit(): Unit {
  const stored = localStorage.getItem(STORAGE_KEY) as Unit | null;
  return stored && UNITS.includes(stored) ? stored : DEFAULT_UNIT;
}

interface UnitContextValue {
  unit: Unit;
  setUnit: (u: Unit) => void;
  units: Unit[];
}

const UnitContext = createContext<UnitContextValue | null>(null);

export function UnitProvider({ children }: { children: ReactNode }) {
  const unit = useSyncExternalStore(subscribe, getStoredUnit, () => DEFAULT_UNIT);

  const setUnit = useCallback((newUnit: Unit) => {
    localStorage.setItem(STORAGE_KEY, newUnit);
    listeners.forEach((l) => l());
  }, []);

  return createElement(
    UnitContext.Provider,
    { value: { unit, setUnit, units: UNITS } },
    children
  );
}

export function useUnit() {
  const ctx = useContext(UnitContext);
  if (!ctx) throw new Error('useUnit must be used within a UnitProvider');
  return ctx;
}
