"use client";

import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Lock, RotateCw } from "lucide-react";
import { useEffect, useState, type PointerEvent } from "react";
import type { Project } from "@/data/projects";

type Shot = NonNullable<Project["screenshots"]>[number];

/**
 * A browser window that plays the project's real screenshots: the URL types
 * itself, shots cross-fade with a slow Ken Burns push, a scan line sweeps,
 * and the whole frame tilts in 3D toward the pointer.
 */
export function BrowserFrame({ shots, url, hue, interval = 3200, priority = false }: { shots: Shot[]; url?: string; hue: number; interval?: number; priority?: boolean }) {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState("");
  const [paused, setPaused] = useState(false);
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 16 });
  const gx = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const gy = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);

  useEffect(() => {
    if (shots.length < 2 || paused) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % shots.length), interval);
    return () => window.clearInterval(id);
  }, [shots.length, interval, paused]);

  useEffect(() => {
    if (!host) return;
    let k = 0;
    const id = window.setInterval(() => {
      k++;
      setTyped(host.slice(0, k));
      if (k >= host.length) window.clearInterval(id);
    }, 45);
    return () => window.clearInterval(id);
  }, [host]);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  const shot = shots[i];
  return (
    <div
      className="relative [perspective:1400px]"
      onPointerMove={onMove}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
        setPaused(false);
      }}
    >
      <div className="absolute -inset-8 -z-10 rounded-[3rem] blur-3xl" style={{ background: `radial-gradient(closest-side, hsl(${hue} 90% 55% / 0.45), transparent)` }} aria-hidden="true" />
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        <div className="relative overflow-hidden rounded-2xl p-px">
          <div className="conic-border absolute inset-[-50%]" style={{ ["--c1" as string]: `hsl(${hue} 95% 65%)`, ["--c2" as string]: "var(--accent-2)" }} aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-[#0b0f1a] shadow-[0_50px_120px_-40px_rgb(0_0_0/0.9)]">
            {/* chrome */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#111727] px-3 py-2.5">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-black/40 px-2.5 py-1 font-mono text-[0.68rem] text-white/70">
                <Lock className="size-3 shrink-0 text-emerald-400" />
                <span className="truncate">
                  {typed}
                  <span className="caret ml-px inline-block h-3 w-px translate-y-0.5 bg-white/70" />
                </span>
              </div>
              <RotateCw className="size-3.5 text-white/40" />
            </div>
            {/* viewport */}
            <div className="relative aspect-[1264/665] overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={shot.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div className="absolute inset-0" animate={{ scale: [1, 1.045] }} transition={{ duration: interval / 1000 + 1, ease: "linear" }}>
                    <Image src={shot.src} alt={shot.alt} fill priority={priority && i === 0} sizes="(min-width: 1024px) 640px, 100vw" className="object-cover object-top" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              <div className="scanline pointer-events-none absolute inset-x-0 top-0 h-1/4 opacity-40" aria-hidden="true" />
              {/* glare that follows the pointer */}
              <motion.div
                className="pointer-events-none absolute inset-0 mix-blend-overlay"
                style={{ background: "radial-gradient(400px circle at var(--gx) var(--gy), rgb(255 255 255 / 0.35), transparent 60%)", ["--gx" as string]: gx, ["--gy" as string]: gy }}
                aria-hidden="true"
              />
              {shot.caption && (
                <AnimatePresence mode="wait">
                  <motion.p
                    key={shot.caption}
                    className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[0.65rem] text-white/85 backdrop-blur"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                  >
                    {shot.caption}
                  </motion.p>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
        {/* progress pips */}
        {shots.length > 1 && (
          <div className="mt-4 flex justify-center gap-1.5" style={{ transform: "translateZ(30px)" }}>
            {shots.map((s, k) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show screenshot ${k + 1}: ${s.caption ?? s.alt}`}
                onClick={() => setI(k)}
                className="relative h-1.5 overflow-hidden rounded-full bg-white/15 transition-all"
                style={{ width: k === i ? 28 : 10 }}
              >
                {k === i && !paused && (
                  <motion.span className="absolute inset-y-0 left-0 bg-white/80" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: interval / 1000, ease: "linear" }} />
                )}
                {k === i && paused && <span className="absolute inset-0 bg-white/80" />}
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
