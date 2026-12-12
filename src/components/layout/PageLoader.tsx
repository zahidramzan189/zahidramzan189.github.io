"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

/**
 * Brief intro shown once per browser session. Skipped entirely for
 * reduced-motion users and on repeat visits in the same session.
 */
export function PageLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setShow(false), seen || reduce ? 0 : 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              className="grid size-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] font-mono text-base font-bold text-white shadow-[0_0_60px_-10px_var(--accent)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {site.initials}
            </motion.div>
            <div className="h-px w-40 overflow-hidden bg-line">
              <motion.div
                className="h-full bg-[linear-gradient(90deg,var(--accent-3),var(--accent),var(--accent-2))]"
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
