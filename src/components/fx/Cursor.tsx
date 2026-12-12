"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Custom cursor: a precise dot plus a lagging ring that grows over
 * interactive elements and shows a label for elements with data-cursor="Label".
 * Fine pointers only.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<{ hover: boolean; label: string; down: boolean; hidden: boolean }>({ hover: false, label: "", down: false, hidden: true });
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    queueMicrotask(() => setEnabled(true));
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement).closest?.("[data-cursor], a, button, [role=tab], input, textarea, select, label") as HTMLElement | null;
      const label = t?.getAttribute("data-cursor") ?? "";
      setState((s) => (s.hover === !!t && s.label === label && !s.hidden ? s : { ...s, hover: !!t, label, hidden: false }));
    };
    const down = () => setState((s) => ({ ...s, down: true }));
    const up = () => setState((s) => ({ ...s, down: false }));
    const leave = () => setState((s) => ({ ...s, hidden: true }));
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = state.label ? 92 : state.hover ? 56 : 34;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300]" style={{ opacity: state.hidden ? 0 : 1, transition: "opacity .3s" }}>
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <div
          className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white transition-[width,height,background-color,border-color,transform] duration-300 ease-out"
          style={{
            width: size,
            height: size,
            transform: `translate(-50%,-50%) scale(${state.down ? 0.85 : 1})`,
            borderColor: state.label ? "transparent" : "rgb(255 255 255 / 0.5)",
            background: state.label ? "linear-gradient(135deg,var(--accent),var(--accent-2))" : state.hover ? "rgb(255 255 255 / 0.08)" : "transparent",
            backdropFilter: state.hover && !state.label ? "invert(1) grayscale(1)" : undefined,
            boxShadow: state.label ? "0 10px 40px -8px var(--accent)" : undefined,
          }}
        >
          {state.label}
        </div>
      </motion.div>
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <div className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference" style={{ opacity: state.label ? 0 : 1 }} />
      </motion.div>
    </div>
  );
}
