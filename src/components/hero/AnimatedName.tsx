"use client";

import { motion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The hero name: letters rise in one by one on load, the surname carries a
 * moving gradient, and each letter springs up when hovered.
 */
export function AnimatedName({ first, last }: { first: string; last: string }) {
  const word = (text: string, offset: number, gradient: boolean) => (
    <span className="inline-flex whitespace-nowrap" aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={"inline-block will-change-transform " + (gradient ? "name-shine" : "")}
            initial={{ y: "105%", rotate: 8, opacity: 0 }}
            animate={{ y: "0%", rotate: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.1 + (offset + i) * 0.045 }}
            whileHover={{ y: "-10%", transition: { type: "spring", stiffness: 500, damping: 12 } }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );

  return (
    <>
      <span className="sr-only">
        {first} {last}
      </span>
      {word(first, 0, false)} {word(last, first.length + 1, true)}
    </>
  );
}
