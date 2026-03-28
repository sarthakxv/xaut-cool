import Link from 'next/link';
import { Suspense } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { GoldPriceBanner } from './GoldPriceBanner';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/charts', label: 'Charts' },
  { href: '/bridges', label: 'Bridges' },
  { href: '/docs/methodology', label: 'Docs' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg-primary)]/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-lg font-bold text-[var(--color-gold-accent)]">
            xaut.cool
          </Link>
          <Suspense fallback={<span className="text-sm text-[var(--color-text-secondary)]">Gold: --</span>}>
            <GoldPriceBanner />
          </Suspense>
        </div>

        <nav className="hidden items-center gap-1 sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
