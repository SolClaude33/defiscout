import ChatScout from "./ChatScout";
import SectionBg from "./SectionBg";

export default function ScoutSection() {
  return (
    <section
      id="scout"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/5 px-5 py-20 sm:px-8 lg:py-28"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
      <SectionBg src="/bg-scout.png" opacity={0.42} speed={60} />
      <div className="relative z-10 mx-auto max-w-[1100px]">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-mist-100 sm:text-4xl lg:text-5xl">
            Ask the scout, get ranked yields.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-mist-400 sm:text-base">
            Type any pair or ask for the top yields. DefiScout scans live
            on-chain pools and returns them ranked, with TVL, volume, fees and
            APR. Every row links to the real pool.
          </p>
        </div>
        <ChatScout />
      </div>
    </section>
  );
}
