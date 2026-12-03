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

        <div className="mt-8 flex items-center justify-between border-t border-[var(--color-border)] pt-6">
          <div className="text-xs text-[var(--color-text-secondary)]">
            <p>xaut.cool by{' '}
              <a
                href="https://x.com/0xsarthak"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-gold-accent)] underline"
              >
                sarthak verma
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
