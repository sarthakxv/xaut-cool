'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/charts', label: 'Charts' },
  { href: '/bridges', label: 'Bridges' },
  { href: '/docs/methodology', label: 'Docs' },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="pt-6">
      <nav className="flex items-center justify-center gap-1">
        {NAV_LINKS.map((link) => {
          const isActive =
            link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-3 sm:px-5 sm:py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-black/[0.08] text-[var(--color-text-primary)] dark:bg-white/[0.12]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
