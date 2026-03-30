import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--color-border)]">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="text-center text-[12px] text-[var(--color-text-secondary)] max-w-[515px] mx-auto opacity-80">
          <p>
            This is a <strong className="text-[var(--color-text-primary)]">third-party</strong> snapshot
            of the current supply of XAUT across multiple blockchains, using publicly accessible on-chain data.
          </p>
          <p className="mt-3">
            Balance attestations of the XAUT supply can be found{' '}
            <a
              href="https://gold.tether.to"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-gold-accent)] underline"
            >
              here
            </a>
            .
          </p>
        </div>

        <div className="mt-8 flex items-end justify-between border-t border-[var(--color-border)] pt-6">
          <div className="text-xs text-[var(--color-text-secondary)]">
            <p>xaut.cool by{' '}
              <a
                href="https://gold.fi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-gold-accent)] underline"
              >
                gold.fi
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://gold.fi"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
              aria-label="gold.fi"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
              </svg>
            </a>
            <a
              href="https://app.gold.fi"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
              aria-label="Launch app"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
