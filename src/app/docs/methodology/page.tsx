import PixelGoldBars from '@/components/assets/PixelGoldBars';

export default function MethodologyPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-center gap-3 sm:gap-4 px-4">
        <PixelGoldBars />
        <span className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--color-text-primary)]">
          xaut.cool
        </span>
      </div>
      <article className="prose prose-invert max-w-none prose-headings:text-[var(--color-text-primary)] prose-p:text-[var(--color-text-secondary)] prose-strong:text-[var(--color-text-primary)] prose-a:text-[var(--color-gold-accent)] prose-a:underline-offset-2 prose-li:text-[var(--color-text-secondary)] prose-code:text-[var(--color-gold-accent)] prose-code:text-[0.85em] prose-pre:overflow-x-auto prose-pre:max-w-full">
        <h1 className="text-2xl font-bold tracking-tight">Methodology</h1>
        <p className="text-base leading-relaxed">
          xaut.cool tracks the total supply of{' '}
          <a href="https://gold.tether.to" target="_blank" rel="noopener noreferrer">
            Tether Gold (XAUT)
          </a>{' '}
          using only on-chain data. We query smart contracts directly — no APIs, no
          third-party aggregators, no off-chain data.
        </p>

        <hr className="border-[var(--color-border)]" />

        <h2 className="text-lg font-semibold">What we track</h2>
        <p>
          XAUT exists in two forms: <strong>native XAUT</strong> issued directly by Tether on
          Ethereum and BNB Chain, and <strong>XAUT0</strong> bridged to other chains via
          LayerZero&apos;s OFT (Omnichain Fungible Token) standard.
        </p>

        <h2 className="text-lg font-semibold">Supply calculation</h2>

        <h3 className="text-base font-medium">Native chains</h3>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 text-sm">
          <code>{`NativeSupply = totalSupply() − sum(treasury balanceOf())`}</code>
        </pre>
        <p>
          We call <code>totalSupply()</code> on the XAUT token contract, then subtract the
          balance held by known Tether treasury addresses. Treasury balances represent
          pre-minted tokens that have not yet entered circulation.
        </p>

        <h3 className="text-base font-medium">Bridged chains (XAUT0)</h3>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 text-sm">
          <code>{`BridgedSupply = OFT totalSupply()`}</code>
        </pre>
        <p>
          On each destination chain, we call <code>totalSupply()</code> on the XAUT0 OFT
          contract. This represents XAUT that has been bridged from a native chain.
        </p>

        <h3 className="text-base font-medium">Total supply</h3>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 text-sm">
          <code>{`Total = sum(NativeSupply) across native chains only`}</code>
        </pre>
        <p>
          Bridged supply is <strong>not</strong> added to the total because it is backed 1:1
          by native XAUT locked in the LayerZero OAdapter contract on Ethereum. Counting both
          would double-count.
        </p>

        <hr className="border-[var(--color-border)]" />

        <h2 className="text-lg font-semibold">Treasury addresses</h2>
        <p>We subtract the following known Tether addresses from the total supply:</p>
        <ul>
          <li>
            <code className="break-all">0x5754284f345afc66a98fbb0a0afe71e0f007b949</code> — Tether Treasury
            (Ethereum)
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Bridge accounting</h2>
        <p>
          The XAUT0 bridge uses LayerZero&apos;s OFT standard. Native XAUT is locked in the{' '}
          <code>OAdapterUpgradeable</code> contract on Ethereum (<code className="break-all">0xb9c2321BB7D0Db468f570D10A424d1Cc8EFd696C</code>),
          and an equivalent amount of XAUT0 is minted on the destination chain. When redeemed,
          XAUT0 is burned and native XAUT is unlocked.
        </p>

        <hr className="border-[var(--color-border)]" />

        <h2 className="text-lg font-semibold">Units</h2>
        <p>1 XAUT = 1 troy ounce of gold. We support four display units:</p>
        <ul>
          <li><strong>Troy ounces (oz)</strong> — the native unit of XAUT</li>
          <li><strong>Grams (g)</strong> — 1 oz = 31.1035 g</li>
          <li><strong>Scudo</strong> — Tether&apos;s fractional unit, 1 oz = 1,000 scudo</li>
          <li><strong>USD</strong> — calculated using the live gold price</li>
        </ul>

        <h2 className="text-lg font-semibold">Data freshness</h2>
        <p>
          Supply data is polled from all chains every 5 minutes. Historical snapshots are
          stored for chart visualization. The gold price is fetched from CoinGecko with a
          Chainlink oracle fallback.
        </p>

        <hr className="border-[var(--color-border)]" />

        <h2 className="text-lg font-semibold">Disclaimer</h2>
        <p className="text-sm">
          xaut.cool is an independent, third-party tracker. We are not affiliated with
          Tether, Tether Gold, or any token issuer. Data is provided as-is from on-chain
          sources. For official transparency data, visit{' '}
          <a href="https://gold.tether.to" target="_blank" rel="noopener noreferrer">
            gold.tether.to
          </a>
          .
        </p>
      </article>
    </div>
  );
}
