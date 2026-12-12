"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Vertical timeline rail that "draws" itself as you scroll. */
export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.4 });
  return (
    <div ref={ref} className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-line md:left-1/2" aria-hidden="true">
      <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-[linear-gradient(to_bottom,var(--accent-3),var(--accent),var(--accent-2))] shadow-[0_0_12px_var(--accent)]" />
    </div>
  );
}
