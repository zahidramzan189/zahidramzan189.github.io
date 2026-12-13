"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Load-time entrance for hero content (plays immediately — no loading screen). */
export function Enter({ children, delay = 0, y = 18, x = 0, className }: { children: ReactNode; delay?: number; y?: number; x?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
