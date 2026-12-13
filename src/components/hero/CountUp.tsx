"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Counts a number up from zero the first time it scrolls into view. Keeps the original decimals. */
export function CountUp({ value, duration = 1.6, delay = 0 }: { value: string; duration?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const target = parseFloat(value);
  const decimals = value.includes(".") ? value.split(".")[1].length : 0;
  const suffix = value.replace(/^[\d.]+/, "");
  const [out, setOut] = useState(value);

  useEffect(() => {
    if (!inView || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setOut(v.toFixed(decimals) + suffix),
    });
    return () => controls.stop();
  }, [inView, target, decimals, suffix, duration, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {out}
    </span>
  );
}
