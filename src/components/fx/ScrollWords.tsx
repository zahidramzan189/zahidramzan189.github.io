"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ children, range, progress, hl }: { children: string; range: [number, number]; progress: MotionValue<number>; hl: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.25em] inline-block ${hl ? "text-gradient" : ""}`}>
      {children}
    </motion.span>
  );
}

/** Paragraph whose words light up one after another as you scroll through it. */
export function ScrollWords({ text, className, highlight = [] }: { text: string; className?: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} hl={highlight.includes(w.replace(/[.,—]/g, "").toLowerCase())}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}
