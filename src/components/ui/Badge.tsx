import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className, tone = "default" }: { children: ReactNode; className?: string; tone?: "default" | "accent" | "live" | "warn" }) {
  const tones = {
    default: "border-line bg-surface text-muted",
    accent: "border-[color-mix(in_oklab,var(--accent)_35%,transparent)] bg-[color-mix(in_oklab,var(--accent)_10%,transparent)] text-[color-mix(in_oklab,var(--accent)_75%,var(--fg))]",
    live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-500 light:text-emerald-700",
    warn: "border-amber-400/40 bg-amber-400/10 text-amber-500 light:text-amber-700",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.7rem] tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}

/** Marks content that is still a placeholder (only rendered in development). */
export function PlaceholderTag({ className }: { className?: string }) {
  return (
    <Badge tone="warn" className={className}>
      placeholder · edit in src/data
    </Badge>
  );
}
