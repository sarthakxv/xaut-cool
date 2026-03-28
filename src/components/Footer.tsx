export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-8 text-center text-sm text-[var(--color-text-secondary)]">
      <p>
        Third-party supply snapshot using on-chain data.
      </p>
      <p className="mt-1">
        Tether Gold transparency:{' '}
        <a
          href="https://gold.tether.to"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--color-gold-accent)] underline"
        >
          gold.tether.to
        </a>
      </p>
    </footer>
  );
}
