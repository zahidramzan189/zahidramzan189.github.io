"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { TextReveal } from "@/components/animations/Reveal";
import { introDelay } from "@/lib/intro";

/**
 * Staggered entrance for hero content. Delays are offset so the hero
 * animates right after the intro loader fades.
 */
export function HeroIntro({
  children,
  delay = 0,
  y = 18,
  headline,
  highlight,
}: {
  children?: ReactNode;
  delay?: number;
  y?: number;
  headline?: string;
  highlight?: string[];
}) {
  if (headline) return <TextReveal text={headline} highlight={highlight} delay={0.25 + introDelay()} />;
  return (
    <motion.div initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: delay + introDelay() }}>
      {children}
    </motion.div>
  );
}
