"use client";

import Image from "next/image";
import {
  Broadcast,
  ShieldCheck,
  ChatText,
  LinkSimple,
  StackSimple,
} from "@phosphor-icons/react";
import SpotlightCard from "./SpotlightCard";
import SectionBg from "./SectionBg";

export default function ValueProps() {
  return (
    <section id="why" className="relative overflow-hidden border-t border-white/5 px-5 py-24 sm:px-8 lg:py-32">
      <SectionBg src="/bg-value.png" opacity={0.5} speed={70} />
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight text-mist-100 sm:text-4xl lg:text-5xl">
          Built to act, not just to watch.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* A: large, with visual */}
          <SpotlightCard
            delay={0}
            className="rounded-2xl border border-white/8 bg-ink-900 p-7 md:col-span-4 md:p-9"
          >
            <div
              aria-hidden
              className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
            />
            <Image
              src="/logo.png"
              alt=""
              aria-hidden
              width={150}
              height={150}
              unoptimized
              className="pointer-events-none absolute -bottom-6 -right-2 opacity-20"
            />
            <Broadcast size={28} weight="duotone" className="text-accent" />
            <h3 className="mt-5 text-2xl font-semibold text-mist-100">
              Live data, not stale snapshots.
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-mist-400">
              Every query sweeps the pools in real time. What you see is what is
              on-chain right now, not last week&apos;s ranking.
            </p>
          </SpotlightCard>

          {/* B */}
          <SpotlightCard
            delay={0.07}
            className="rounded-2xl border border-white/8 bg-ink-900 p-7 md:col-span-2"
          >
            <ShieldCheck size={26} weight="duotone" className="text-accent" />
            <h3 className="mt-5 text-lg font-semibold text-mist-100">Risk filter</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-mist-500">
              A liquidity floor and a flag on reward-inflated APY. Fewer traps,
              better calls.
            </p>
          </SpotlightCard>

          {/* C */}
          <SpotlightCard
            delay={0.14}
            className="rounded-2xl border border-white/8 bg-ink-900 p-7 md:col-span-2"
          >
            <ChatText size={26} weight="duotone" className="text-accent" />
            <h3 className="mt-5 text-lg font-semibold text-mist-100">Plain language</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-mist-500">
              Ask the way you talk: a pair, or the top yields right now. No menus,
              no filters.
            </p>
          </SpotlightCard>

          {/* D */}
          <SpotlightCard
            delay={0.21}
            className="rounded-2xl border border-white/8 bg-ink-900 p-7 md:col-span-2"
          >
            <LinkSimple size={26} weight="duotone" className="text-accent" />
            <h3 className="mt-5 text-lg font-semibold text-mist-100">Direct link</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-mist-500">
              Every result links to the real pool on DeFiLlama. Verify before you
              put a single dollar in.
            </p>
          </SpotlightCard>

          {/* E: tinted */}
          <SpotlightCard
            delay={0.28}
            className="rounded-2xl border border-accent/15 bg-accent/[0.06] p-7 md:col-span-2"
          >
            <StackSimple size={26} weight="duotone" className="text-accent" />
            <h3 className="mt-5 text-lg font-semibold text-mist-100">Multi-chain</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-mist-400">
              Ethereum, BSC and Base from one place, without switching tabs.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
