"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { FiverrIcon, GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { useState, type PointerEvent } from "react";
type Item = { href: string; label: string; value: string };
const icons = { Email: Mail, WhatsApp: WhatsappIcon, Phone, LinkedIn: LinkedinIcon, GitHub: GithubIcon, Fiverr: FiverrIcon } as Record<string, (p: { className?: string }) => React.ReactNode>;

const tint: Record<string, string> = {
  Email: "rgb(109 139 255 / 0.25)",
  WhatsApp: "rgb(37 211 102 / 0.25)",
  Phone: "rgb(34 211 238 / 0.22)",
  LinkedIn: "rgb(10 102 194 / 0.3)",
  GitHub: "rgb(255 255 255 / 0.14)",
  Fiverr: "rgb(29 191 115 / 0.25)",
};
const iconBg: Record<string, string> = {
  Email: "linear-gradient(135deg,#6d8bff,#a78bfa)",
  WhatsApp: "linear-gradient(135deg,#25d366,#128c7e)",
  Phone: "linear-gradient(135deg,#22d3ee,#0891b2)",
  LinkedIn: "linear-gradient(135deg,#0a66c2,#004182)",
  GitHub: "linear-gradient(135deg,#3b3f4a,#16181d)",
  Fiverr: "linear-gradient(135deg,#1dbf73,#0b8a4f)",
};

/** Animated contact tiles: pointer spotlight, icon lift, one-tap copy for email and phone. */
export function ContactTiles({ items }: { items: Item[] }) {
  const [copied, setCopied] = useState("");
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {}
  };

  return (
    <ul className="grid min-w-0 gap-3">
      {items.map(({ href, label, value }, i) => {
        const Icon = icons[label] ?? ArrowUpRight;
        const external = href.startsWith("http");
        const canCopy = label === "Email" || label === "WhatsApp";
        return (
          <motion.li
            key={label}
            className="min-w-0"
            initial={{ opacity: 0, y: 24, rotateX: -12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
          >
            <div onPointerMove={move} style={{ ["--tile" as string]: tint[label] }} className="contact-tile card group relative flex items-center gap-4 overflow-hidden px-4 py-3.5 transition-transform duration-300 hover:-translate-y-1">
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} data-cursor="Open" className="absolute inset-0 z-0" aria-label={`${label}: ${value}`} />
              <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" style={{ background: iconBg[label] }}>
                <Icon className="size-5" />
              </span>
              <span className="pointer-events-none relative min-w-0 flex-1">
                <span className="block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-subtle">{label}</span>
                <span className="block truncate font-medium text-fg">{value}</span>
              </span>
              {canCopy ? (
                <button
                  type="button"
                  onClick={() => copy(label, value)}
                  className="relative z-10 grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
                  aria-label={`Copy ${label.toLowerCase()}`}
                >
                  {copied === label ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                </button>
              ) : (
                <ArrowUpRight className="relative size-4 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              )}
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
