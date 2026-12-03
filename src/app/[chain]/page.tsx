import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getChain } from '@/config/chains';
import { readChainSupply, readGoldPrice } from '@/lib/redis';
import { getChainHistory } from '@/lib/supabase';
import { ChainIcon } from '@/components/ChainIcon';
import { shortenAddress } from '@/lib/format';
import { ChainSupplyDisplay } from './ChainSupplyDisplay';
import { ChainMiniChart } from './ChainMiniChart';

export const dynamic = 'force-dynamic';

export default async function ChainPage({
  params,
}: {
  params: Promise<{ chain: string }>;
}) {
  const { chain: chainId } = await params;
  const chainConfig = getChain(chainId);
  if (!chainConfig) notFound();

  const [supply, goldPrice, history] = await Promise.all([
    readChainSupply(chainId),
    readGoldPrice(),
    getChainHistory(chainId, 24 * 7),
  ]);

  if (!supply) {
    return (
      <div className="py-20 text-center text-[var(--color-text-secondary)]">
        No data available for this chain yet.
      </div>
    );
  }

  const explorerTokenUrl = chainConfig.family === 'evm'
    ? `${chainConfig.explorerUrl}/token/${chainConfig.tokenAddress}`
    : chainConfig.family === 'solana'
      ? `${chainConfig.explorerUrl}/token/${chainConfig.tokenAddress}`
      : `${chainConfig.explorerUrl}/${chainConfig.tokenAddress}`;

  return (
    <div className="space-y-8">
      <Link
        href="/"
        className="inline-block -my-3 py-3 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
      >
        &larr; All chains
      </Link>

      <div className="flex items-center gap-4 mt-5">
        <ChainIcon chainId={chainId} name={chainConfig.name} size={40} />
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            {chainConfig.name}
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {chainConfig.type === 'native' ? 'Native XAUT' : 'XAUT0 (Bridged)'}
          </p>
        </div>
      </div>

      <ChainSupplyDisplay supply={supply} goldPriceUsd={goldPrice?.priceUsd ?? '0'} />

      {history.length > 0 && <ChainMiniChart data={history} />}

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
        <h2 className="mb-3 text-sm font-medium text-[var(--color-text-secondary)]">
          Contract
        </h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">Token</span>
            <a
              href={explorerTokenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[var(--color-gold-accent)] underline"
            >
              {shortenAddress(chainConfig.tokenAddress)}
            </a>
          </div>
          {chainConfig.oftAddress && (
            <div className="flex justify-between">
              <span className="text-[var(--color-text-secondary)]">
                {chainConfig.type === 'native' ? 'OAdapter (Lock)' : 'OFT'}
              </span>
              <span className="font-mono text-[var(--color-text-primary)]">
                {shortenAddress(chainConfig.oftAddress)}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-[var(--color-text-secondary)]">Decimals</span>
            <span className="text-[var(--color-text-primary)]">{chainConfig.decimals}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
