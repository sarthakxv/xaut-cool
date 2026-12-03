# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Public tracker for Tether Gold (XAUT) supply across 9 blockchain networks. Uses on-chain data only. Deployed on Vercel.

## Commands

```bash
pnpm dev          # dev server on port 3005
pnpm build        # production build
pnpm lint         # eslint
pnpm test         # vitest (all tests)
pnpm test:watch   # vitest watch mode
```

Run a single test file:
```bash
pnpm vitest run __tests__/lib/format.test.ts
```

Tests live in `__tests__/` mirroring `src/` structure. Vitest with `globals: true` (no imports needed for `describe`/`it`/`expect`).

## Architecture

### Data Flow

```
QStash cron (every 5 min)
  → POST /api/cron/poll-supply
  → fetches totalSupply from 9 RPCs in parallel (Promise.allSettled)
  → computes net supply (native: totalSupply - treasury; bridged: totalSupply as-is)
  → writes snapshots to Supabase (historical) + Redis (latest, TTL 600s)

Frontend (async Server Components)
  → reads latest from Redis directly (no API routes for reads)
  → reads historical data from Supabase for charts/deltas
```

### Supply Calculation

- **Native chains** (Ethereum, BNB): `totalSupply() - treasury balanceOf()` — these count toward the global total
- **Bridged chains** (XAUT0 via LayerZero OFT): `totalSupply()` only — NOT added to total (backed 1:1 by locked native XAUT)
- **Total**: sum of native chain `netSupply` values only

### Key Domain Concepts

- **XAUT vs XAUT0**: XAUT is the native token on Ethereum/BNB. XAUT0 is the bridged version on other chains via LayerZero OFT contracts
- **Units**: Everything stored in troy ounces (oz). Client converts on-demand to grams, scudo, or USD via `convertOz()`. Preference in localStorage via `UnitContext`
- **Deltas**: Supply changes over 1h/24h/7d/30d. Prefers DB snapshots, falls back to CoinGecko market data
- **Gold price**: Primary source CoinGecko, fallback Chainlink XAU/USD oracle on Ethereum

### Rendering Model

- All pages use `export const dynamic = 'force-dynamic'` (no ISR)
- Page components are async Server Components that fetch data directly
- Client components (`'use client'`) handle charts, toggles, and unit conversion
- `useUnit()` hook provides current unit + setter; components receive `goldPriceUsd` as prop for USD conversion

### Storage

- **Supabase (PostgreSQL)**: `supply_snapshots` table (chain_id, total_supply, net_supply, treasury, recorded_at) + `gold_price_history`. Schema in `supabase/schema.sql`
- **Upstash Redis**: Namespaced keys under `xaut:` prefix (`xaut:latest`, `xaut:chain:{id}`, `xaut:gold_price`, `xaut:deltas`). 10-min TTL

### RPC Layer

- EVM chains use Viem for `totalSupply()` / `balanceOf()` calls (`src/lib/rpc/evm.ts`)
- Solana uses `@solana/web3.js` Connection API (`src/lib/rpc/solana.ts`)
- Most chains have a primary + fallback RPC configured in `src/config/chains.ts`

### Chain Configuration

All 9 chains defined in `src/config/chains.ts` with contract addresses, RPC URLs, and chain metadata. Helper exports: `NATIVE_CHAINS`, `BRIDGED_CHAINS`, `EVM_CHAINS`, `SOLANA_CHAINS`.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript 6, Tailwind CSS 4, Viem 2, @solana/web3.js 3, Recharts 3, Supabase, Upstash Redis/QStash. Package manager: pnpm.

## Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json and vitest.config.ts).

## Environment Variables

See `.env.example` for required keys: Supabase, Upstash Redis/QStash, Alchemy (EVM RPC), Helius (Solana RPC), CoinGecko. QStash signature verification only runs in production.
