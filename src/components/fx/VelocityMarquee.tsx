"use client";

import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";
import { useRef } from "react";

/** Giant text strip that drifts on its own and surges with scroll speed/direction. */
export function VelocityMarquee({ items, baseVelocity = -2, outline = false, size = "lg", className = "" }: { items: string[]; baseVelocity?: number; outline?: boolean; size?: "sm" | "lg"; className?: string }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const smooth = useSpring(v, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [8, -8]);
  const x = useTransform(baseX, (val) => `${wrap(-25, -50, val)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = items.map((t, i) => (
    <span key={i} className="flex shrink-0 items-center gap-[0.35em] pr-[0.35em]">
      <span className={outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--border-strong)] transition-colors hover:text-fg" : size === "sm" ? "transition-colors hover:text-fg" : "text-fg"}>{t}</span>
      <span className="inline-block size-[0.28em] rotate-45 rounded-[0.05em] bg-[linear-gradient(135deg,var(--accent-3),var(--accent-2))]" />
    </span>
  ));

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
      <motion.div className={`flex w-max font-semibold leading-[1.1] tracking-[-0.04em] ${size === "sm" ? "text-[clamp(1.4rem,3vw,2.4rem)] text-muted" : "text-[clamp(3rem,9vw,8.5rem)]"}`} style={{ x, skewX: skew }}>
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  );
}
