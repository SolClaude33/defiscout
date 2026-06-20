"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

export default function ParallaxBackdrop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Backdrop drifts down slower than the page content (classic parallax).
  const bgY = useTransform(scrollY, [0, 1100], [0, 130]);
  const bgScale = useTransform(scrollY, [0, 1100], [1, 1.08]);
  const bgOpacity = useTransform(scrollY, [0, 900], [0.88, 0.2]);
  // Two glow blobs move at different rates for depth.
  const blobA = useTransform(scrollY, [0, 1000], [0, -120]);
  const blobB = useTransform(scrollY, [0, 1000], [0, 90]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        style={{
          y: reduce ? 0 : bgY,
          scale: reduce ? 1 : bgScale,
          opacity: reduce ? 0.6 : bgOpacity,
        }}
        className="absolute inset-x-0 -top-[12%] h-[126%]"
      >
        <Image src="/hero-backdrop.png" alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>

      {/* color depth blobs */}
      <motion.div
        style={{ y: reduce ? 0 : blobA }}
        className="absolute -left-32 top-24 h-[440px] w-[440px] rounded-full bg-accent/16 blur-[120px]"
      />
      <motion.div
        style={{ y: reduce ? 0 : blobB }}
        className="absolute -right-24 top-1/3 h-[400px] w-[400px] rounded-full bg-accent-2/14 blur-[120px]"
      />

      {/* legibility + grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/55 to-ink-950" />
      <div className="grid-faint absolute inset-0 opacity-40" />
    </div>
  );
}
