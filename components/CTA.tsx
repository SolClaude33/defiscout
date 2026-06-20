export default function CTA() {
  return (
    <section className="relative border-t border-white/5 px-5 py-24 sm:px-8 lg:py-32">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-3xl border border-white/8 px-6 py-16 text-center sm:px-12 lg:py-24">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,rgba(52,211,153,0.18),transparent_60%)]"
        />
        <div aria-hidden className="grid-faint absolute inset-0 opacity-30" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-mist-100 sm:text-4xl lg:text-5xl">
            Where is the best yield right now?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-mist-400 sm:text-base">
            Ask the agent. A live, on-chain answer in seconds.
          </p>
          <a
            href="#scout"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-ink-950 transition-transform active:scale-95"
          >
            Try it
          </a>
        </div>
      </div>
    </section>
  );
}
