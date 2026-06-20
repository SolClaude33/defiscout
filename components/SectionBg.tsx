"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

// Full-bleed, transparent section background texture. The PNG is luminance-keyed
// (black -> transparent) so there is no rectangle; a vertical fade mask blends
// it into the neighbouring sections, and it drifts gently on scroll (parallax).
export default function SectionBg({
  src,
  opacity = 0.5,
  speed = 70,
}: {
  src: string;
  opacity?: number;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  const fade =
    "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)";

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div
        style={{
          y: reduce ? 0 : y,
          opacity,
          maskImage: fade,
          WebkitMaskImage: fade,
        }}
        className="absolute inset-x-0 -top-[15%] h-[130%]"
      >
        <Image src={src} alt="" fill unoptimized sizes="100vw" className="object-cover" />
      </motion.div>
    </div>
  );
}
