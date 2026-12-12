"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

/** Aurora light, perspective grid and drifting orbs that parallax with the pointer. */
export function HeroBackdrop() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });
  const x1 = useTransform(sx, (v) => v * 60);
  const y1 = useTransform(sy, (v) => v * 40);
  const x2 = useTransform(sx, (v) => v * -90);
  const y2 = useTransform(sy, (v) => v * -60);
  const gx = useTransform(sx, (v) => v * 20);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {/* perspective floor grid */}
      <motion.div className="absolute inset-x-[-20%] bottom-[-10%] h-[70%] [perspective:600px]" style={{ x: gx }}>
        <div className="hero-floor absolute inset-0 origin-bottom [transform:rotateX(62deg)]" />
      </motion.div>
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_30%_20%,#000_10%,transparent_60%)]" />
      {/* aurora */}
      <motion.div className="aurora absolute left-[-10%] top-[-25%] h-[42rem] w-[56rem] rounded-full blur-3xl" style={{ x: x1, y: y1, background: "radial-gradient(closest-side, rgb(34 211 238 / 0.28), transparent)" }} />
      <motion.div className="aurora-2 absolute right-[-15%] top-[5%] h-[38rem] w-[44rem] rounded-full blur-3xl" style={{ x: x2, y: y2, background: "radial-gradient(closest-side, rgb(167 139 250 / 0.28), transparent)" }} />
      <motion.div className="aurora absolute bottom-[-20%] left-[30%] h-[30rem] w-[50rem] rounded-full blur-3xl" style={{ x: x2, background: "radial-gradient(closest-side, rgb(109 139 255 / 0.22), transparent)" }} />
      {/* light beam */}
      <div className="beam absolute left-1/2 top-0 h-[120%] w-[30rem] -translate-x-1/2 bg-[linear-gradient(180deg,rgb(109_139_255/0.18),transparent_70%)] blur-2xl [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]" />
      {/* drifting sparks */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="spark absolute size-[3px] rounded-full bg-white"
          style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * -1.3}s`, animationDuration: `${7 + (i % 5)}s`, opacity: 0.25 + (i % 4) * 0.15 }}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,var(--bg),transparent)]" />
    </div>
  );
}
