"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-[linear-gradient(90deg,var(--accent-3),var(--accent),var(--accent-2))] shadow-[0_0_12px_var(--accent)]"
      style={{ scaleX }}
    />
  );
}
