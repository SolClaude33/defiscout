import Image from "next/image";

const COLS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Coverage", href: "#coverage" },
      { label: "The agent", href: "#agent" },
    ],
  },
  {
    title: "Data",
    links: [
      { label: "DeFiLlama", href: "https://defillama.com/yields" },
      { label: "Uniswap", href: "https://app.uniswap.org" },
      { label: "PancakeSwap", href: "https://pancakeswap.finance" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="DefiScout" width={28} height={28} unoptimized />
              <span className="text-[16px] font-semibold tracking-tight text-mist-100">
                Defi<span className="accent-text">Scout</span>
              </span>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-mist-500">
              The agent that scouts the best DeFi pool yields, on-chain and live.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            {COLS.map((col) => (
              <div key={col.title}>
                <div className="font-mono text-[12px] uppercase tracking-wider text-mist-600">
                  {col.title}
                </div>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-[14px] text-mist-400 transition-colors hover:text-mist-100"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-[12px] text-mist-600 sm:flex-row sm:items-center sm:justify-between">
          <span>DefiScout · on-chain DeFi agent</span>
          <span className="max-w-md leading-relaxed">
            For educational purposes only. Not financial advice. Always do your
            own research before investing.
          </span>
        </div>
      </div>
    </footer>
  );
}
