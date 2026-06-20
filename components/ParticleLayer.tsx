"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

// Parallax particle field. Black base with green/cyan dots, blended with
// `screen` so only the particles show over the dark section.
export default function ParticleLayer({
  className = "",
  speed = 120,
}: {
  className?: string;
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        style={{
          y: reduce ? 0 : y,
          backgroundImage: "url(/particles.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-x-0 -top-[25%] h-[150%] opacity-50 mix-blend-screen"
      />
    </div>
  );
}
