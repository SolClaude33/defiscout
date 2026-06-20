// Shared, framework-agnostic scout logic. Safe to import on client and server.
// No Node-only APIs here. The route handler adds the live fetch + memory cache.

export type RawPool = {
  chain: string;
  project: string;
  symbol: string;
  tvlUsd: number | null;
  apy: number | null;
  apyBase: number | null;
  apyReward: number | null;
  volumeUsd1d?: number | null;
  apyPct7D?: number | null;
  pool: string;
};

export type ScoutPool = {
  protocol: string;
  chain: string;
  pair: string;
  apy: number; // total APR
  apyBase: number; // fee APR
  apyReward: number; // reward APR
  tvlUsd: number;
  volumeUsd1d: number;
  change7d: number; // apy change over 7d (percentage points)
  url: string;
  risk: "ok" | "high";
};

export type ScoutResponse = {
  query: string;
  pair: string[];
  results: ScoutPool[];
  live: boolean;
  fallback: boolean; // true when no exact pair match, showing top yields instead
  note?: string;
};

export const TARGET_CHAINS = ["Ethereum", "BSC", "Base"] as const;

const PROJECT_PRETTY: Record<string, string> = {
  "uniswap-v4": "Uniswap v4",
  "uniswap-v3": "Uniswap v3",
  "uniswap-v2": "Uniswap v2",
  "pancakeswap-amm-v3": "PancakeSwap v3",
  "pancakeswap-amm": "PancakeSwap v2",
};

// Minimum liquidity to be considered (filters out junk + stale pools).
export const TVL_FLOOR = 75_000;
// APY above this is flagged as high risk (reward-farm inflation, not flat fee yield).
const APY_RISK_CAP = 300;
// Anything above this is excluded outright (almost always a broken / exit pool).
const APY_HARD_CAP = 5_000;

// Token aliases so "ETH" matches WETH pools, "BNB" matches WBNB, etc.
const SYNONYMS: Record<string, string[]> = {
  ETH: ["ETH", "WETH"],
  WETH: ["WETH", "ETH"],
  BNB: ["BNB", "WBNB"],
  WBNB: ["WBNB", "BNB"],
  BTC: ["BTC", "BTCB", "WBTC"],
  WBTC: ["WBTC", "BTC", "BTCB"],
  BTCB: ["BTCB", "BTC", "WBTC"],
  MATIC: ["MATIC", "WMATIC", "POL"],
  POL: ["POL", "MATIC", "WMATIC"],
  USD: ["USDC", "USDT", "DAI"],
};

// Words to ignore when extracting tokens from a free-text query.
const STOPWORDS = new Set([
  "BEST", "TOP", "POOL", "POOLS", "FOR", "YIELD", "YIELDS", "APY", "APR",
  "SHOW", "ME", "FIND", "THE", "RIGHT", "NOW", "ON", "CHAIN", "ONCHAIN",
  "LIVE", "VS", "PAIR", "WHAT", "WHERE", "GET", "WITH", "AND", "OR",
  "MEJOR", "POOLS", "PARA", "RENDIMIENTO", "RENTABILIDAD",
  "BSC", "BASE", "ETH", "ETHEREUM", // chains handled separately
]);

export function prettyProtocol(slug: string): string {
  return PROJECT_PRETTY[slug] ?? slug;
}

function poolUrl(id: string): string {
  return `https://defillama.com/yields/pool/${id}`;
}

// Pull candidate tokens out of a free-text query.
export function parsePair(query: string): string[] {
  const raw = query.toUpperCase().match(/[A-Z0-9]{2,12}/g) ?? [];
  const tokens: string[] = [];
  for (const t of raw) {
    if (STOPWORDS.has(t)) continue;
    if (/^\d+$/.test(t)) continue;
    if (!tokens.includes(t)) tokens.push(t);
  }
  // ETH is both a chain-ish word and a real token. If the user clearly typed a
  // pair like "ETH/USDC", re-add ETH as a token.
  if (/\bETH\b/i.test(query) && !tokens.includes("ETH")) {
    const pairish = /eth\s*[\/\-x]\s*\w+|\w+\s*[\/\-x]\s*eth/i.test(query);
    if (pairish || tokens.length < 2) tokens.unshift("ETH");
  }
  return tokens.slice(0, 3);
}

function aliasesFor(token: string): string[] {
  return SYNONYMS[token] ?? [token];
}

function symbolTokens(symbol: string): string[] {
  return symbol.toUpperCase().split(/[^A-Z0-9]+/).filter(Boolean);
}

function matchesAllTokens(symbol: string, tokens: string[]): boolean {
  const symToks = symbolTokens(symbol);
  return tokens.every((tok) =>
    aliasesFor(tok).some((alias) => symToks.includes(alias)),
  );
}

function toScoutPool(p: RawPool): ScoutPool {
  const apy = Math.max(0, p.apy ?? 0);
  return {
    protocol: prettyProtocol(p.project),
    chain: p.chain,
    pair: p.symbol.replace(/\s+/g, ""),
    apy,
    apyBase: Math.max(0, p.apyBase ?? 0),
    apyReward: Math.max(0, p.apyReward ?? 0),
    tvlUsd: p.tvlUsd ?? 0,
    volumeUsd1d: Math.max(0, p.volumeUsd1d ?? 0),
    change7d: p.apyPct7D ?? 0,
    url: poolUrl(p.pool),
    risk: apy > APY_RISK_CAP ? "high" : "ok",
  };
}

// Pure ranking over a raw pool list. Used by both the live route and snapshot.
export function rankPools(
  pools: RawPool[],
  tokens: string[],
  live: boolean,
): ScoutResponse {
  const eligible = pools.filter(
    (p) =>
      /uniswap|pancake/i.test(p.project) &&
      (TARGET_CHAINS as readonly string[]).includes(p.chain) &&
      (p.tvlUsd ?? 0) >= TVL_FLOOR &&
      (p.apy ?? 0) > 0 &&
      (p.apy ?? 0) < APY_HARD_CAP,
  );

  let matched =
    tokens.length >= 1
      ? eligible.filter((p) => matchesAllTokens(p.symbol, tokens))
      : [];

  let fallback = false;
  let note: string | undefined;

  if (matched.length === 0) {
    fallback = true;
    matched = eligible;
    note =
      tokens.length >= 2
        ? `No live pools with enough liquidity for ${tokens.join("/")} right now. Showing the top yields instead.`
        : "Top live yields right now across Uniswap and PancakeSwap.";
  }

  const results = matched
    .map(toScoutPool)
    .sort((a, b) => b.apy - a.apy)
    .slice(0, 8);

  return {
    query: tokens.join("/"),
    pair: tokens,
    results,
    live,
    fallback,
    note,
  };
}

// Baked snapshot: served when the live DeFiLlama fetch is unreachable, so the
// chat never shows a spinner-then-error. Numbers are realistic, not perfect.
export const SNAPSHOT_POOLS: RawPool[] = [
  { chain: "BSC", project: "pancakeswap-amm-v3", symbol: "WBNB-USDT", tvlUsd: 8_240_000, apy: 24.3, apyBase: 24.3, apyReward: 0, volumeUsd1d: 31_200_000, apyPct7D: 2.1, pool: "snapshot-1" },
  { chain: "BSC", project: "uniswap-v3", symbol: "USDT-WBNB", tvlUsd: 3_510_000, apy: 18.7, apyBase: 18.7, apyReward: 0, volumeUsd1d: 9_800_000, apyPct7D: -1.4, pool: "snapshot-2" },
  { chain: "Base", project: "uniswap-v3", symbol: "WETH-USDC", tvlUsd: 14_620_000, apy: 21.4, apyBase: 19.9, apyReward: 1.5, volumeUsd1d: 44_500_000, apyPct7D: -3.2, pool: "snapshot-3" },
  { chain: "Ethereum", project: "uniswap-v3", symbol: "USDC-WETH", tvlUsd: 88_100_000, apy: 12.9, apyBase: 12.9, apyReward: 0, volumeUsd1d: 120_400_000, apyPct7D: 0.8, pool: "snapshot-4" },
  { chain: "Base", project: "pancakeswap-amm-v3", symbol: "WETH-USDC", tvlUsd: 2_140_000, apy: 16.2, apyBase: 14.1, apyReward: 2.1, volumeUsd1d: 5_300_000, apyPct7D: 1.2, pool: "snapshot-5" },
  { chain: "BSC", project: "pancakeswap-amm-v3", symbol: "CAKE-WBNB", tvlUsd: 5_430_000, apy: 32.6, apyBase: 9.4, apyReward: 23.2, volumeUsd1d: 7_100_000, apyPct7D: -5.1, pool: "snapshot-6" },
  { chain: "Ethereum", project: "uniswap-v3", symbol: "USDC-USDT", tvlUsd: 41_300_000, apy: 6.4, apyBase: 6.4, apyReward: 0, volumeUsd1d: 60_900_000, apyPct7D: 0.3, pool: "snapshot-7" },
  { chain: "BSC", project: "uniswap-v3", symbol: "BTCB-WBNB", tvlUsd: 1_980_000, apy: 15.1, apyBase: 15.1, apyReward: 0, volumeUsd1d: 3_400_000, apyPct7D: -0.6, pool: "snapshot-8" },
];

export function snapshotResponse(query: string): ScoutResponse {
  const tokens = parsePair(query);
  return rankPools(SNAPSHOT_POOLS, tokens, false);
}

export const EXAMPLE_QUERIES = [
  "WBNB / USDT",
  "WETH / USDC",
  "CAKE / WBNB",
  "Top yields right now",
];
