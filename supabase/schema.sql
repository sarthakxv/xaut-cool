-- Supply snapshots: one row per chain per poll (every 5 min)
CREATE TABLE supply_snapshots (
  id            BIGSERIAL PRIMARY KEY,
  chain_id      TEXT NOT NULL,
  chain_type    TEXT NOT NULL CHECK (chain_type IN ('native', 'bridged')),
  total_supply  NUMERIC NOT NULL,
  treasury      NUMERIC NOT NULL DEFAULT 0,
  net_supply    NUMERIC NOT NULL,
  bridge_locked NUMERIC DEFAULT 0,
  recorded_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_snapshots_chain_time ON supply_snapshots (chain_id, recorded_at DESC);
CREATE INDEX idx_snapshots_time ON supply_snapshots (recorded_at DESC);

-- Gold price history: one row per poll
CREATE TABLE gold_price_history (
  id          BIGSERIAL PRIMARY KEY,
  price_usd   NUMERIC NOT NULL,
  source      TEXT NOT NULL DEFAULT 'coingecko',
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_gold_price_time ON gold_price_history (recorded_at DESC);
