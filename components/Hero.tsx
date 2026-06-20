import ParallaxBackdrop from "./ParallaxBackdrop";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] overflow-hidden pt-16">
      <ParallaxBackdrop />

      <div className="relative mx-auto grid min-h-[calc(100dvh-4rem)] max-w-[1240px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-0">
        {/* Left: message */}
        <div className="flex flex-col">
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/8 px-3 py-1 font-mono text-[11px] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            Live on-chain yields
          </span>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-mist-100 sm:text-5xl lg:text-6xl">
            The best DeFi yield,
            <br />
            <span className="accent-text">scouted live.</span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-mist-300 sm:text-base">
            Ask for any pair. DefiScout ranks the top pool yields across Uniswap
            and PancakeSwap on Base, BSC and Ethereum.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#scout"
              className="rounded-full bg-accent px-5 py-3 text-[14px] font-semibold text-ink-950 transition-transform active:scale-95"
            >
              Try it
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-white/12 px-5 py-3 text-[14px] font-medium text-mist-200 transition-colors hover:border-white/25 hover:text-mist-100"
            >
              How it works
            </a>
          </div>

          <p className="mt-7 font-mono text-[12px] text-mist-600">
            16,000+ pools scanned · data via DeFiLlama
          </p>
        </div>

        {/* Right: holographic radar visual */}
        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
