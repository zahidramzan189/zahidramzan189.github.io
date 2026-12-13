"use client";

import { motion } from "motion/react";

/** Small gradient rule that draws itself in next to a section label. */
export function GrowLine() {
  return (
    <motion.span
      aria-hidden="true"
      className="h-px w-8 origin-left bg-[linear-gradient(90deg,var(--accent-3),transparent)]"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    />
  );
}
