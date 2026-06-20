"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

// The holographic radar visual. Black background drops out via `screen` blend.
// Scroll parallax: it drifts upward and tilts as you scroll past the hero, so
// the parallax is clearly visible against the backdrop (which drifts down).
export default function HeroVisual() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -180]);
  const rotate = useTransform(scrollY, [0, 900], [0, -7]);
  const scale = useTransform(scrollY, [0, 900], [1, 1.06]);

  return (
    <motion.div
      style={{ y: reduce ? 0 : y, rotate: reduce ? 0 : rotate, scale: reduce ? 1 : scale }}
      className="relative mx-auto aspect-square w-full max-w-[520px]"
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-accent/15 blur-[90px]"
      />
      <motion.div
        animate={reduce ? undefined : { y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full"
      >
        <Image
          src="/hero-radar.png"
          alt="DefiScout radar scanning on-chain pools"
          fill
          priority
          unoptimized
          sizes="(max-width: 1024px) 80vw, 520px"
          className="object-contain"
        />
      </motion.div>
    </motion.div>
  );
}
