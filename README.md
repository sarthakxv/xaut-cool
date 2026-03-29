# xaut.cool

Public tracker for [Tether Gold (XAUT)](https://gold.tether.to) across all native and XAUT0 bridged chains. Uses only on-chain data.

## Architecture

```
QStash (every 5 min) → /api/cron/poll-supply → RPCs (9 chains)
                                              → Supabase (historical)
                                              → Redis (latest cache)

Frontend (Next.js) ← Redis (supply data) ← Supabase (charts/deltas)
```

## Stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Viem, @solana/web3.js, Recharts, Supabase, Upstash Redis/QStash, Vercel

## Chains Tracked

**Native XAUT:** Ethereum, BNB Chain
**XAUT0 (Bridged via LayerZero OFT):** Arbitrum, Avalanche, Celo, HyperEVM, Ink, Polygon, Solana

## Setup

```bash
pnpm install
cp .env.example .env.local  # fill in credentials
pnpm dev                    # http://localhost:3005
```

### External Services

- **Supabase** — run `supabase/schema.sql` in the SQL editor
- **Upstash Redis** — cache layer for latest supply
- **Upstash QStash** — cron schedule (`*/5 * * * *` → `/api/cron/poll-supply`)
- **Alchemy** — EVM RPC (Ethereum, Arbitrum, Polygon)
- **Helius** — Solana RPC

## Scripts

```
pnpm dev        # dev server on port 3005
pnpm build      # production build
pnpm test       # run tests
```

## Supply Calculation

```
Native:  totalSupply() - treasury balanceOf()
Bridged: OFT totalSupply() (not added to total — backed 1:1 by locked native XAUT)
Total:   sum(native chains only)
```

## License

ISC
