"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  PaperPlaneRight,
  MagnifyingGlass,
  TrendUp,
  Warning,
  ArrowUpRight,
  CaretUp,
  CaretDown,
} from "@phosphor-icons/react";
import {
  snapshotResponse,
  EXAMPLE_QUERIES,
  type ScoutResponse,
  type ScoutPool,
} from "@/lib/scout";

type Msg =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "agent"; data: ScoutResponse | null };

const fmtPct = (n: number) => `${n.toFixed(1)}%`;
const fmtUsd = (n: number) =>
  n >= 1e9
    ? `$${(n / 1e9).toFixed(1)}B`
    : n >= 1e6
      ? `$${(n / 1e6).toFixed(1)}M`
      : n >= 1e3
        ? `$${Math.round(n / 1e3)}k`
        : `$${Math.round(n)}`;

const SEED = "WBNB / USDT";
let uid = 0;
const nextId = () => ++uid;

export default function ChatScout() {
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>(() => [
    { id: nextId(), role: "user", text: SEED },
    { id: nextId(), role: "agent", data: snapshotResponse(SEED) },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const seededRef = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, reduce]);

  // Silently upgrade the seeded snapshot to live data in place.
  useEffect(() => {
    if (seededRef.current) return;
    seededRef.current = true;
    (async () => {
      try {
        const res = await fetch("/api/scout", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ query: SEED }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as ScoutResponse;
        setMessages((prev) => {
          const copy = [...prev];
          for (let i = copy.length - 1; i >= 0; i--) {
            if (copy[i].role === "agent") {
              copy[i] = { ...copy[i], role: "agent", data };
              break;
            }
          }
          return copy;
        });
      } catch {
        /* keep snapshot */
      }
    })();
  }, []);

  async function runQuery(qRaw: string) {
    const q = qRaw.trim();
    if (!q || busy) return;
    setInput("");
    setBusy(true);
    const loadingId = nextId();
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: "user", text: q },
      { id: loadingId, role: "agent", data: null },
    ]);

    let data: ScoutResponse;
    try {
      const res = await fetch("/api/scout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: q }),
      });
      data = res.ok ? ((await res.json()) as ScoutResponse) : snapshotResponse(q);
    } catch {
      data = snapshotResponse(q);
    }

    setMessages((prev) =>
      prev.map((m) => (m.id === loadingId ? { ...m, role: "agent", data } : m)),
    );
    setBusy(false);
  }

  return (
    <div className="glass-panel flex h-[640px] w-full flex-col overflow-hidden rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-pulse-dot" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          <span className="font-mono text-[13px] tracking-tight text-mist-100">
            DefiScout agent
          </span>
        </div>
        <span className="font-mono text-[11px] text-mist-500">
          Uniswap · PancakeSwap · 3 chains
        </span>
      </div>

      {/* Conversation (internal scroll) */}
      <div ref={scrollRef} className="scout-scroll flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-5">
        <AnimatePresence initial={false}>
          {messages.map((m) =>
            m.role === "user" ? (
              <motion.div
                key={m.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex justify-end"
              >
                <div className="flex items-center gap-2 rounded-xl rounded-br-sm border border-white/10 bg-ink-800 px-3.5 py-2">
                  <MagnifyingGlass size={14} className="text-accent" weight="bold" />
                  <span className="font-mono text-[13px] text-mist-100">{m.text}</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={m.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {m.data === null ? <Scanning /> : <ResultTable data={m.data} reduce={!!reduce} />}
              </motion.div>
            ),
          )}
        </AnimatePresence>
      </div>

      {/* Input + chips */}
      <div className="border-t border-white/8 px-4 py-3.5 sm:px-5">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {EXAMPLE_QUERIES.map((ex) => (
            <button
              key={ex}
              onClick={() => runQuery(ex)}
              disabled={busy}
              className="rounded-full border border-white/10 bg-ink-850 px-2.5 py-1 font-mono text-[11px] text-mist-300 transition-colors hover:border-accent/40 hover:text-mist-100 disabled:opacity-50"
            >
              {ex}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runQuery(input);
          }}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-900 px-3.5 py-2.5 focus-within:border-accent/50"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for a pair, e.g. WETH / USDC"
            aria-label="Ask the scout about a token pair"
            className="flex-1 bg-transparent font-mono text-[14px] text-mist-100 placeholder:text-mist-600 focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send query"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-ink-950 transition-transform active:scale-95 disabled:opacity-40"
          >
            <PaperPlaneRight size={16} weight="fill" />
          </button>
        </form>
      </div>
    </div>
  );
}

function Scanning() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 font-mono text-[12px] text-mist-500">
        <span className="inline-block h-3 w-3 animate-sweep rounded-full border border-accent border-t-transparent" />
        scanning pools on-chain...
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-9 animate-pulse rounded-md bg-ink-800"
          style={{ animationDelay: `${i * 110}ms`, opacity: 1 - i * 0.18 }}
        />
      ))}
    </div>
  );
}

function Trend({ v }: { v: number }) {
  if (!v || Math.abs(v) < 0.05) return <span className="text-mist-600">·</span>;
  const up = v > 0;
  return (
    <span className={`inline-flex items-center gap-0.5 ${up ? "text-accent" : "text-rose-400"}`}>
      {up ? <CaretUp size={9} weight="fill" /> : <CaretDown size={9} weight="fill" />}
      {Math.abs(v).toFixed(1)}
    </span>
  );
}

function ResultTable({ data, reduce }: { data: ScoutResponse; reduce: boolean }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-mist-500">
          <TrendUp size={13} weight="bold" className="text-accent" />
          {data.fallback ? "top yields right now" : `top pools · ${data.pair.join("/")}`}
        </span>
        <span className="font-mono text-[10px] text-mist-600">
          {data.live ? "live · DeFiLlama" : "snapshot"}
        </span>
      </div>

      {data.note && (
        <p className="font-sans text-[12px] leading-snug text-mist-500">{data.note}</p>
      )}

      <div className="overflow-x-auto rounded-xl border border-white/8">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="bg-ink-850/70 font-mono text-[10.5px] uppercase tracking-wider text-mist-600">
              <th className="px-3 py-2.5 font-medium">Pair</th>
              <th className="px-3 py-2.5 font-medium">Protocol</th>
              <th className="px-3 py-2.5 font-medium">Network</th>
              <th className="px-3 py-2.5 text-right font-medium">TVL</th>
              <th className="px-3 py-2.5 text-right font-medium">24h Vol</th>
              <th className="px-3 py-2.5 text-right font-medium">Fees</th>
              <th className="px-3 py-2.5 text-right font-medium">Rewards</th>
              <th className="px-3 py-2.5 text-right font-medium">APR</th>
              <th className="px-2 py-2.5" />
            </tr>
          </thead>
          <tbody className="font-mono text-[12.5px]">
            {data.results.map((r, i) => (
              <Row key={`${r.pair}-${r.chain}-${i}`} r={r} last={i === data.results.length - 1} />
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function Row({ r, last }: { r: ScoutPool; last: boolean }) {
  return (
    <tr className={`group ${last ? "" : "border-b border-white/6"} transition-colors hover:bg-ink-800/60`}>
      <td className="px-3 py-2.5">
        <span className="flex items-center gap-1.5">
          <span className="font-medium text-mist-100">{r.pair}</span>
          {r.risk === "high" && (
            <Warning size={12} weight="fill" className="text-amber-400" aria-label="High APY, higher risk" />
          )}
        </span>
      </td>
      <td className="px-3 py-2.5 text-mist-400">{r.protocol}</td>
      <td className="px-3 py-2.5 text-mist-400">{r.chain}</td>
      <td className="px-3 py-2.5 text-right text-mist-300">{fmtUsd(r.tvlUsd)}</td>
      <td className="px-3 py-2.5 text-right text-mist-400">{r.volumeUsd1d ? fmtUsd(r.volumeUsd1d) : "·"}</td>
      <td className="px-3 py-2.5 text-right text-mist-300">{fmtPct(r.apyBase)}</td>
      <td className="px-3 py-2.5 text-right text-mist-400">
        {r.apyReward > 0.05 ? fmtPct(r.apyReward) : "·"}
      </td>
      <td className="px-3 py-2.5 text-right">
        <span className="flex items-center justify-end gap-1.5">
          <span className="text-[9px]"><Trend v={r.change7d} /></span>
          <span className="font-semibold accent-text">{fmtPct(r.apy)}</span>
        </span>
      </td>
      <td className="px-2 py-2.5 text-right">
        <a
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${r.pair} pool on DeFiLlama`}
          className="inline-flex text-mist-600 transition-colors hover:text-accent"
        >
          <ArrowUpRight size={14} />
        </a>
      </td>
    </tr>
  );
}
