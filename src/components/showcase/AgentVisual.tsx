"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

const SCRIPT = [
  { step: "PERCEIVE", log: "screenshot → 14 UI elements found" },
  { step: "PLAN", log: "open Downloads › report.xlsx" },
  { step: "ACT", log: "double_click(412, 238)" },
  { step: "VERIFY", log: "Excel window is open ✓" },
  { step: "PLAN", log: "summarise column C, draft email" },
  { step: "ACT", log: "type(\"Weekly summary…\")" },
  { step: "CONFIRM", log: "send email to manager? awaiting you" },
];
const TARGETS = [
  { x: 18, y: 30 },
  { x: 18, y: 30 },
  { x: 62, y: 46 },
  { x: 62, y: 46 },
  { x: 40, y: 70 },
  { x: 70, y: 74 },
  { x: 84, y: 86 },
];
const STEPS = ["PERCEIVE", "PLAN", "ACT", "VERIFY"];

/**
 * Concept animation for the in-development computer-use agent: a desktop the
 * agent "sees" (element boxes), a cursor it drives, and its reasoning log.
 * Illustrative only.
 */
export function AgentVisual({ className }: { className?: string }) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setK((n) => (n + 1) % SCRIPT.length), 1500);
    return () => window.clearInterval(id);
  }, []);
  const cur = SCRIPT[k];
  const t = TARGETS[k];

  return (
    <div className={`relative overflow-hidden bg-[radial-gradient(120%_90%_at_20%_0%,#2a1650,#0b0a1a_60%)] ${className ?? ""}`} role="img" aria-label="Concept animation: an AI agent perceiving the screen, planning and controlling the mouse">
      {/* desktop icons */}
      {[
        { x: 8, y: 20, n: "Downloads" },
        { x: 8, y: 42, n: "Browser" },
        { x: 8, y: 64, n: "Mail" },
      ].map((d) => (
        <div key={d.n} className="absolute flex flex-col items-center gap-1" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
          <span className="block size-9 rounded-lg bg-white/15 ring-1 ring-white/20" />
          <span className="font-mono text-[0.55rem] text-white/60">{d.n}</span>
        </div>
      ))}
      {/* app window */}
      <motion.div
        className="absolute left-[34%] top-[16%] w-[58%] rounded-lg border border-white/15 bg-[#14122a]/90 shadow-2xl"
        animate={{ opacity: k >= 3 ? 1 : 0.35, scale: k >= 3 ? 1 : 0.96 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex gap-1 border-b border-white/10 px-2 py-1.5">
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/30" />
        </div>
        <div className="grid grid-cols-4 gap-px p-2">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="h-3 rounded-sm bg-white/10" style={{ opacity: i % 4 === 2 && k >= 4 ? 1 : 0.6, background: i % 4 === 2 && k >= 4 ? "rgb(167 139 250 / 0.5)" : undefined }} />
          ))}
        </div>
      </motion.div>
      {/* perception box on current target */}
      <motion.div
        className="absolute rounded-md border-2 border-dashed border-fuchsia-400/90"
        animate={{ left: `calc(${t.x}% - 26px)`, top: `calc(${t.y}% - 24px)`, opacity: [0, 1] }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: 52, height: 48 }}
      >
        <span className="absolute -top-4 left-0 whitespace-nowrap rounded bg-fuchsia-400 px-1 font-mono text-[0.5rem] font-bold text-black">target</span>
      </motion.div>
      {/* cursor */}
      <motion.div className="absolute z-10" animate={{ left: `${t.x}%`, top: `${t.y}%` }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}>
        <svg width="18" height="18" viewBox="0 0 24 24" className="drop-shadow-[0_2px_6px_rgb(0_0_0/0.6)]">
          <path d="M3 2l7 19 2.5-7.5L20 11z" fill="white" stroke="black" strokeWidth="1.2" />
        </svg>
        {cur.step === "ACT" && (
          <motion.span key={k} className="absolute -left-3 -top-3 size-7 rounded-full border-2 border-white" initial={{ scale: 0.2, opacity: 1 }} animate={{ scale: 1.8, opacity: 0 }} transition={{ duration: 0.8 }} />
        )}
      </motion.div>
      {/* agent log */}
      <div className="absolute inset-x-3 bottom-3 rounded-lg border border-white/10 bg-black/70 p-2.5 font-mono text-[0.62rem] backdrop-blur">
        <div className="mb-1.5 flex gap-1">
          {STEPS.map((s) => (
            <span key={s} className={`rounded px-1.5 py-0.5 transition-colors ${cur.step === s ? "bg-fuchsia-400 text-black" : "bg-white/10 text-white/50"}`}>
              {s}
            </span>
          ))}
          {cur.step === "CONFIRM" && <span className="rounded bg-amber-400 px-1.5 py-0.5 text-black">CONFIRM</span>}
        </div>
        <p className="truncate text-white/85">
          <span className="text-fuchsia-300">agent›</span> {cur.log}
          <span className="caret ml-0.5 inline-block h-2.5 w-1.5 translate-y-0.5 bg-white/70" />
        </p>
      </div>
      {/* goal bubble */}
      <div className="absolute right-3 top-3 max-w-[55%] rounded-xl rounded-tr-sm bg-white/90 px-2.5 py-1.5 text-[0.62rem] font-medium text-black shadow-lg">
        “Summarise report.xlsx and email my manager”
      </div>
    </div>
  );
}
