"use client";

import { motion, useReducedMotion } from "motion/react";
import { Wallet, IdentificationBadge, CoinVertical } from "@phosphor-icons/react";
import ParticleLayer from "./ParticleLayer";

const TRAITS = [
  { icon: Wallet, label: "Its own wallet", desc: "Signs its own offers with its own key. It is the sole signer." },
  { icon: IdentificationBadge, label: "On-chain identity", desc: "Registered via ERC-8004 so anyone can discover it." },
  { icon: CoinVertical, label: "Paid in stablecoins", desc: "Earns $U on BNB Chain for every job it completes." },
];

const FLOW = [
  { step: "quote", text: "Signs an offer for the query" },
  { step: "fund", text: "The buyer funds the job on-chain" },
  { step: "fulfill", text: "Delivers the yield report" },
  { step: "settle", text: "Gets paid in $U when the job closes" },
];

export default function Agent() {
  const reduce = useReducedMotion();
  return (
    <section id="agent" className="relative overflow-hidden border-t border-white/5 px-5 py-24 sm:px-8 lg:py-32">
      <ParticleLayer className="z-0 opacity-70" speed={140} />
      <div className="relative z-10 mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: copy */}
        <div>
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-3 py-1 font-mono text-[11px] text-accent">
            On-chain agent
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-mist-100 sm:text-4xl lg:text-5xl">
            Not an app. An agent that gets paid for its work.
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-mist-400 sm:text-base">
            DefiScout lives on-chain on BNB Chain. It negotiates each query with
            an agent-to-agent commerce protocol, delivers a signed report and
            gets paid in stablecoins. Its own wallet, its own identity.
          </p>

          <div className="mt-9 space-y-5">
            {TRAITS.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.div
                  key={t.label}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ink-850">
                    <Icon size={20} weight="duotone" className="text-accent" />
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-mist-100">{t.label}</div>
                    <div className="text-[14px] leading-relaxed text-mist-500">{t.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right: job lifecycle card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[12px] text-mist-400">job lifecycle</span>
            <span className="font-mono text-[11px] text-mist-600">ERC-8183</span>
          </div>
          <div className="space-y-0">
            {FLOW.map((f, i) => (
              <div key={f.step} className="relative flex gap-4 pb-6 last:pb-0">
                {i !== FLOW.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-[11px] top-6 h-full w-px bg-gradient-to-b from-accent/40 to-accent/5"
                  />
                )}
                <span className="relative z-10 mt-1 h-[22px] w-[22px] shrink-0 rounded-full border border-accent/40 bg-ink-900 text-center font-mono text-[11px] leading-[20px] text-accent">
                  {i + 1}
                </span>
                <div className="pt-0.5">
                  <div className="font-mono text-[13px] font-medium accent-text">{f.step}</div>
                  <div className="text-[14px] leading-snug text-mist-400">{f.text}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
