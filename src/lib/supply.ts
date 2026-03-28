import type { ChainType } from '@/types';

export function computeNetSupply(
  totalSupply: string,
  treasuryBalances: string[],
  chainType: ChainType
): string {
  const total = parseFloat(totalSupply);
  if (chainType === 'bridged' || treasuryBalances.length === 0) {
    return totalSupply;
  }
  const treasurySum = treasuryBalances.reduce((sum, b) => sum + parseFloat(b), 0);
  const net = total - treasurySum;
  return parseFloat(net.toFixed(6)).toString();
}

export function computeTotal(
  chains: { netSupply: string; chainType: ChainType }[]
): string {
  const total = chains
    .filter((c) => c.chainType === 'native')
    .reduce((sum, c) => sum + parseFloat(c.netSupply), 0);
  return parseFloat(total.toFixed(6)).toString();
}

export function computePercentages(
  chains: { id: string; netSupply: string }[],
  total: string
): Record<string, number> {
  const totalNum = parseFloat(total);
  if (totalNum === 0) {
    return Object.fromEntries(chains.map((c) => [c.id, 0]));
  }
  return Object.fromEntries(
    chains.map((c) => [
      c.id,
      parseFloat(((parseFloat(c.netSupply) / totalNum) * 100).toFixed(2)),
    ])
  );
}

export function computeDelta(
  currentTotal: string,
  pastTotal: number | null
): { amount: string; percentage: number } | null {
  if (pastTotal === null) return null;
  const current = parseFloat(currentTotal);
  const diff = current - pastTotal;
  const pct = pastTotal > 0 ? (diff / pastTotal) * 100 : 0;
  return {
    amount: parseFloat(diff.toFixed(6)).toString(),
    percentage: parseFloat(pct.toFixed(4)),
  };
}
