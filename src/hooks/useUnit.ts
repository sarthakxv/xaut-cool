'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Unit } from '@/types';
import type { ReactNode } from 'react';
import { createElement } from 'react';

const STORAGE_KEY = 'xaut-unit-preference';
const UNITS: Unit[] = ['usd', 'oz', 'g', 'scudo'];

interface UnitContextValue {
  unit: Unit;
  setUnit: (u: Unit) => void;
  units: Unit[];
}

const UnitContext = createContext<UnitContextValue | null>(null);

export function UnitProvider({ children }: { children: ReactNode }) {
  const [unit, setUnitState] = useState<Unit>('usd');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Unit | null;
    if (stored && UNITS.includes(stored)) {
      setUnitState(stored);
    }
  }, []);

  const setUnit = useCallback((newUnit: Unit) => {
    setUnitState(newUnit);
    localStorage.setItem(STORAGE_KEY, newUnit);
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
