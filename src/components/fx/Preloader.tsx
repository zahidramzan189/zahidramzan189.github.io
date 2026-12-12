"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const ease = [0.76, 0, 0.24, 1] as const;
const NAME = "ZAHID RAMZAN";

/**
 * Cinematic intro: a counter runs to 100 while the name rises letter by
 * letter, then the screen splits open. Once per session; skipped for reduced motion.
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    const play = document.documentElement.dataset.intro === "running";
    try {
      sessionStorage.setItem("intro-v2", "1");
    } catch {}
    if (!play) {
      queueMicrotask(() => setShow(false));
      document.documentElement.dataset.intro = "done";
      return;
    }
    const start = performance.now();
    const dur = 2000;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.dataset.intro = "done";
          window.dispatchEvent(new Event("intro-done"));
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="preloader-root fixed inset-0 z-[250] overflow-hidden" aria-hidden="true" exit={{ transition: { duration: 1.1 } }}>
          {/* split panels */}
          <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-[#03050b]" exit={{ y: "-100%", transition: { duration: 1, ease } }} />
          <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#03050b]" exit={{ y: "100%", transition: { duration: 1, ease } }} />
          <motion.div className="absolute inset-0 grid place-items-center" exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)", transition: { duration: 0.45 } }}>
            <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(109_139_255/0.25),transparent)] blur-2xl" />
            <div className="relative flex flex-col items-center">
              <div className="flex overflow-hidden text-[clamp(2.2rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.05em] text-white">
                {NAME.split("").map((c, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "110%", rotate: 8 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.045 }}
                  >
                    {c === " " ? " " : c}
                  </motion.span>
                ))}
              </div>
              <motion.p
                className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.5em] text-white/50"
                initial={{ opacity: 0, letterSpacing: "1.2em" }}
                animate={{ opacity: 1, letterSpacing: "0.5em" }}
                transition={{ duration: 1.2, delay: 0.6 }}
              >
                Machine Learning · AI Engineer
              </motion.p>
              <div className="mt-10 h-px w-64 overflow-hidden bg-white/10">
                <div className="h-full bg-[linear-gradient(90deg,#22d3ee,#6d8bff,#a78bfa)]" style={{ width: `${n}%` }} />
              </div>
            </div>
            <span className="absolute bottom-8 right-8 font-mono text-[clamp(3rem,10vw,8rem)] font-semibold leading-none tracking-tighter text-white/[0.08] tabular-nums">
              {String(n).padStart(3, "0")}
            </span>
            <span className="absolute bottom-10 left-8 font-mono text-xs uppercase tracking-[0.3em] text-white/40">Loading experience</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
