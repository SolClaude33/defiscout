"use client";

import { motion, useReducedMotion } from "motion/react";
import SectionBg from "./SectionBg";

const CHAINS = ["Ethereum", "BSC", "Base"] as const;

const ROWS: {
  protocol: string;
  versions: Record<(typeof CHAINS)[number], string[]>;
}[] = [
  { protocol: "Uniswap", versions: { Ethereum: ["v2", "v3", "v4"], BSC: ["v3"], Base: ["v3", "v4"] } },
  { protocol: "PancakeSwap", versions: { Ethereum: ["v3"], BSC: ["v2", "v3"], Base: ["v3"] } },
];

function Cell({ versions }: { versions: string[] }) {
  if (!versions.length) {
    return <span className="font-mono text-sm text-mist-600">·</span>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {versions.map((v) => (
        <span
          key={v}
          className="rounded-md border border-accent/20 bg-accent/8 px-2 py-0.5 font-mono text-[11px] text-accent"
        >
          {v}
        </span>
      ))}
    </div>
  );
}

export default function Coverage() {
  const reduce = useReducedMotion();
  return (
    <section id="coverage" className="relative overflow-hidden border-t border-white/5 px-5 py-24 sm:px-8 lg:py-32">
      <SectionBg src="/bg-coverage.png" opacity={0.4} speed={70} />
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-mist-100 sm:text-4xl lg:text-5xl">
          Two protocols. Three chains. One agent.
        </h2>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-mist-400 sm:text-base">
          DefiScout covers the deepest pools on the leading AMMs, across the EVM
          chains that actually move volume.
        </p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-white/8 bg-ink-900/50"
        >
          <div className="grid grid-cols-[1.2fr_1fr_1fr_1fr] border-b border-white/8 bg-ink-850/60">
            <div className="px-5 py-4 font-mono text-[12px] uppercase tracking-wider text-mist-600">
              protocol
            </div>
            {CHAINS.map((c) => (
              <div key={c} className="px-5 py-4 text-[14px] font-medium text-mist-200">
                {c}
              </div>
            ))}
          </div>
          {ROWS.map((row, idx) => (
            <div
              key={row.protocol}
              className={`grid grid-cols-[1.2fr_1fr_1fr_1fr] items-center ${
                idx !== ROWS.length - 1 ? "border-b border-white/8" : ""
              }`}
            >
              <div className="px-5 py-5 text-[16px] font-semibold text-mist-100">
                {row.protocol}
              </div>
              {CHAINS.map((c) => (
                <div key={c} className="px-5 py-5">
                  <Cell versions={row.versions[c]} />
                </div>
              ))}
            </div>
          ))}
        </motion.div>

        <p className="mt-5 font-mono text-[12px] text-mist-600">
          More protocols and chains coming. Yield data via DeFiLlama.
        </p>
      </div>
    </section>
  );
}
