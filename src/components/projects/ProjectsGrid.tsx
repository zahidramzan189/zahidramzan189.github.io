"use client";

import { AnimatePresence, motion } from "motion/react";
import { Children, isValidElement, useState, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  categories: string[];
  /** Server-rendered cards; each must carry a data-category prop on the wrapper. */
  children: ReactNode;
};

/**
 * Client-side category filter around server-rendered project cards.
 * Cards animate in with a stagger and re-flow smoothly when filtered.
 */
export function ProjectsGrid({ categories, children }: Props) {
  const [active, setActive] = useState("All");
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{ "data-category": string; "data-span"?: string }>[];
  const shown = items.filter((c) => active === "All" || c.props["data-category"] === active);
  const tabs = ["All", ...categories];

  return (
    <div>
      <div role="tablist" aria-label="Filter projects by category" className="-mx-1 mb-10 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {tabs.map((t) => {
          const count = t === "All" ? items.length : items.filter((c) => c.props["data-category"] === t).length;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active === t}
              onClick={() => setActive(t)}
              className={cn("relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors", active === t ? "text-fg" : "text-muted hover:text-fg")}
            >
              {active === t && <motion.span layoutId="proj-tab" className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-surface-strong" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              {t} <span className="ml-1 font-mono text-xs text-subtle">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((child, i) => (
            <motion.li
              layout
              key={child.key}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
              className={cn("h-full", active === "All" && child.props["data-span"] === "wide" && "md:col-span-2")}
            >
              {child}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
