'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Unit } from '@/types';

const STORAGE_KEY = 'xaut-unit-preference';
const UNITS: Unit[] = ['oz', 'g', 'scudo', 'usd'];

export function useUnit() {
  const [unit, setUnitState] = useState<Unit>('oz');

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

  return { unit, setUnit, units: UNITS };
}
