import {
  rankPools,
  parsePair,
  snapshotResponse,
  SNAPSHOT_POOLS,
  type RawPool,
} from "@/lib/scout";

// POST body with a pair always makes this dynamic; no static caching.
export const dynamic = "force-dynamic";

const DEFILLAMA_URL = "https://yields.llama.fi/pools";
const TTL_MS = 10 * 60 * 1000; // refresh live data every 10 minutes

// Module-level in-memory cache. The DeFiLlama payload is ~10.6MB, well above
// Next's fetch data-cache limit, so we cache it ourselves in process memory.
let cache: { data: RawPool[]; ts: number } | null = null;
let inflight: Promise<RawPool[]> | null = null;

async function fetchPools(): Promise<RawPool[]> {
  const res = await fetch(DEFILLAMA_URL, {
    cache: "no-store",
    signal: AbortSignal.timeout(9000),
    headers: { accept: "application/json" },
  });
  if (!res.ok) throw new Error(`DeFiLlama ${res.status}`);
  const json = (await res.json()) as { data?: RawPool[] };
  if (!json.data?.length) throw new Error("DeFiLlama empty payload");
  return json.data;
}

// Returns live pools (and live=true), or falls back to stale cache / snapshot.
async function getPools(): Promise<{ pools: RawPool[]; live: boolean }> {
  const now = Date.now();
  if (cache && now - cache.ts < TTL_MS) {
    return { pools: cache.data, live: true };
  }
  try {
    if (!inflight) inflight = fetchPools();
    const data = await inflight;
    cache = { data, ts: now };
    return { pools: data, live: true };
  } catch {
    if (cache) return { pools: cache.data, live: true }; // serve stale but real
    return { pools: SNAPSHOT_POOLS, live: false };
  } finally {
    inflight = null;
  }
}

export async function POST(request: Request) {
  let query = "";
  try {
    const body = (await request.json()) as { query?: unknown };
    query = typeof body.query === "string" ? body.query.slice(0, 120) : "";
  } catch {
    query = "";
  }

  try {
    const { pools, live } = await getPools();
    const tokens = parsePair(query);
    const result = rankPools(pools, tokens, live);
    return Response.json(result);
  } catch {
    // Last-resort guarantee: never error out, always return something usable.
    return Response.json(snapshotResponse(query));
  }
}
