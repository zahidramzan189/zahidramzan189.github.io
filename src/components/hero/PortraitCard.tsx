"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { site } from "@/config/site";

/** Hero portrait with a subtle 3D tilt that follows the pointer (fine pointers only). */
export function PortraitCard() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[23rem] [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* slow orbit rings */}
      <div className="orbit pointer-events-none absolute -inset-8 -z-10 rounded-full opacity-40" aria-hidden="true" />
      <div className="orbit pointer-events-none absolute -inset-16 -z-10 rounded-full opacity-20 [animation-direction:reverse] [animation-duration:60s]" aria-hidden="true" />
      {/* glow */}
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(109_139_255/0.35),transparent)] blur-2xl" aria-hidden="true" />
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        {/* gradient frame */}
        <div className="rounded-[2rem] bg-[linear-gradient(140deg,rgb(109_139_255/0.7),rgb(167_139_250/0.25)_35%,rgb(255_255_255/0.05)_60%,rgb(34_211_238/0.55))] p-px shadow-[0_40px_100px_-40px_rgb(40_60_200/0.7)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1px)] bg-[#0b1224]">
            <Image
              src="/images/portrait/portrait-hero.webp"
              alt={`Portrait of ${site.name}`}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 640px) 23rem, 88vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(to_top,rgb(5_7_13/0.85),transparent)]" aria-hidden="true" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3" style={{ transform: "translateZ(40px)" }}>
              <div>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-white/60">Currently building</p>
                <p className="mt-0.5 font-semibold tracking-tight text-white">An AI agent that operates a PC</p>
              </div>
              <span className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/10 font-mono text-[0.65rem] font-bold text-white backdrop-blur">
                {site.initials}
              </span>
            </div>
          </div>
        </div>

        {/* floating code card */}
        <motion.div
          className="glass absolute -left-6 top-10 hidden w-56 rounded-2xl border border-line p-3.5 font-mono text-[0.68rem] leading-relaxed shadow-2xl sm:block lg:-left-16"
          style={{ transform: "translateZ(60px)" }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="mb-2 flex gap-1.5">
            <span className="size-2 rounded-full bg-rose-400/70" />
            <span className="size-2 rounded-full bg-amber-400/70" />
            <span className="size-2 rounded-full bg-emerald-400/70" />
          </div>
          <p>
            <span className="text-accent-2">model</span> <span className="text-subtle">=</span> <span className="text-accent-3">XGBClassifier</span>()
          </p>
          <p>
            <span className="text-accent-2">model</span>.<span className="text-accent">fit</span>(X_train, y_train)
          </p>
          <p className="mt-1 text-subtle"># ROC-AUC</p>
          <p>
            <span className="text-emerald-400 light:text-emerald-700">0.95</span> <span className="text-subtle">✓ deployed</span>
          </p>
        </motion.div>

        {/* floating chips */}
        <motion.div
          className="glass absolute -right-3 top-1/3 hidden items-center gap-2 rounded-full border border-line px-3 py-2 text-xs font-medium shadow-xl sm:flex lg:-right-10"
          style={{ transform: "translateZ(50px)" }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse-ring" /> 3 apps deployed
        </motion.div>
        <motion.div
          className="glass absolute -bottom-5 right-8 hidden items-center gap-2 rounded-full border border-line px-3 py-2 font-mono text-[0.7rem] shadow-xl sm:flex"
          style={{ transform: "translateZ(70px)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <span className="text-accent">{">"}</span> cv · ml · agents
        </motion.div>
      </motion.div>
    </div>
  );
}
