import Image from "next/image";

const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage" },
  { label: "The agent", href: "#agent" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="DefiScout" width={30} height={30} priority unoptimized />
          <span className="text-[17px] font-semibold tracking-tight text-mist-100">
            Defi<span className="accent-text">Scout</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] text-mist-300 transition-colors hover:text-mist-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#scout"
          className="rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-ink-950 transition-transform active:scale-95"
        >
          Try it
        </a>
      </nav>
    </header>
  );
}
