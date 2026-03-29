'use client';

import { ThemeProvider } from 'next-themes';
import { UnitProvider } from '@/hooks/useUnit';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <UnitProvider>{children}</UnitProvider>
    </ThemeProvider>
  );
}
