"use client";

import { motion, useReducedMotion } from "motion/react";
import { ChatCircleDots, Crosshair, ChartLineUp } from "@phosphor-icons/react";
import SectionBg from "./SectionBg";

const STEPS = [
  {
    icon: ChatCircleDots,
    title: "Ask",
    body: "Type a pair or ask for the top yields right now. Plain language, no forms.",
  },
  {
    icon: Crosshair,
    title: "Scan",
    body: "The agent sweeps 16,000+ on-chain pools in real time and filters by liquidity and risk.",
  },
  {
    icon: ChartLineUp,
    title: "Rank",
    body: "It returns the best yields with APR, TVL, fees and a direct link to the pool.",
  },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <section id="how-it-works" className="relative overflow-hidden border-t border-white/5 px-5 py-24 sm:px-8 lg:py-32">
      <SectionBg src="/bg-how.png" opacity={0.4} speed={80} />
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-mist-100 sm:text-4xl lg:text-5xl">
          From question to best pool, in seconds.
        </h2>

        <div className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-accent/0 via-accent/40 to-accent-2/0 md:block"
          />
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-ink-850">
                  <Icon size={26} weight="duotone" className="text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-mist-100">{s.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-mist-500">{s.body}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
