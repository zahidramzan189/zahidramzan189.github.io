"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, ExternalLink, Hammer } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Magnetic } from "@/components/fx/Magnetic";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function StatusPill({ live }: { live: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em]",
        live
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300 light:text-emerald-700"
          : "border-amber-400/30 bg-amber-400/10 text-amber-300 light:text-amber-700",
      )}
    >
      {live ? <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse-ring" /> : <Hammer className="size-3" />}
      {live ? "Deployed" : "In development"}
    </span>
  );
}

/** Large card for a deployed project: content and live screenshots side by side, with scroll parallax. */
function FeatureCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const visualY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const numberY = useTransform(scrollYProgress, [0, 1], [-40, 60]);
  const flip = i % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease }}
      className="group relative overflow-hidden rounded-[2rem] border border-line bg-bg-elev shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)]"
    >
      {/* tinted backdrop */}
      <div
        className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-100 sm:opacity-80"
        style={{ background: `radial-gradient(90% 120% at ${flip ? "0%" : "100%"} 0%, hsl(${p.hue} 85% 50% / 0.18), transparent 55%), radial-gradient(60% 80% at ${flip ? "100%" : "0%"} 100%, hsl(${(p.hue + 50) % 360} 85% 55% / 0.10), transparent 60%)` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" aria-hidden="true" />
      <motion.span
        style={{ y: numberY }}
        className={cn(
          "pointer-events-none absolute -top-10 select-none text-[12rem] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_var(--border-strong)] sm:text-[16rem]",
          flip ? "-left-4" : "-right-4",
        )}
        aria-hidden="true"
      >
        {String(i + 1).padStart(2, "0")}
      </motion.span>

      <div className={cn("relative grid gap-10 p-6 sm:p-10 lg:items-center lg:gap-12 lg:p-12", flip ? "lg:grid-cols-[1.18fr_0.82fr]" : "lg:grid-cols-[0.82fr_1.18fr]")}>
        <div className={cn("min-w-0", flip && "lg:order-2")}>
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill live />
            <span className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">{p.category}</span>
          </div>
          <h3 className="mt-5 text-[2.1rem] font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">{p.name}</h3>
          <p className="mt-2 text-lg text-muted">{p.subtitle}</p>
          <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>

          {p.highlights && (
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {p.highlights.map((h, k) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease, delay: 0.25 + k * 0.08 }}
                  className="min-w-0 rounded-xl border border-line bg-surface p-2.5 sm:p-3"
                >
                  <dd className="break-words text-base font-semibold leading-tight tracking-tight xs:text-lg sm:text-2xl" style={{ color: `hsl(${p.hue} 90% 68%)` }}>
                    {h.value}
                  </dd>
                  <dt className="mt-0.5 text-[0.7rem] leading-tight text-subtle">{h.label}</dt>
                </motion.div>
              ))}
            </dl>
          )}

          {p.stack && (
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
              {p.stack.slice(0, 7).map((t) => (
                <li key={t} className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[0.7rem] text-muted">
                  {t}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {p.links?.live && (
              <Magnetic>
                <a
                  href={p.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Visit"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="size-4" /> Open live app
                </a>
              </Magnetic>
            )}
            <Magnetic>
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="Open"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-fg transition-colors hover:bg-surface-strong"
              >
                Case study <ArrowUpRight className="size-4" />
              </Link>
            </Magnetic>
            {p.links?.github && (
              <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 px-2 text-sm text-muted hover:text-fg">
                Source code <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>

        <motion.div style={{ y: visualY }} className={cn("min-w-0", flip && "lg:order-1")}>
          <Link href={`/projects/${p.slug}`} data-cursor="View" aria-label={`${p.name} case study`} className="block">
            <ProjectVisual project={p} priority={i === 0} />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}

/** Compact card for a project that is still being built. */
function LabCard({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease, delay: i * 0.12 }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-bg-elev p-6 transition-colors hover:border-line-strong sm:p-8"
    >
      <div
        className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: `radial-gradient(80% 90% at 100% 0%, hsl(${p.hue} 85% 50% / 0.16), transparent 60%)` }}
        aria-hidden="true"
      />
      <div className="relative min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill live={false} />
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">{p.category}</span>
        </div>
        <div className="mt-6 transition-transform duration-700 group-hover:-translate-y-1">
          <ProjectVisual project={p} />
        </div>
        <h3 className="mt-7 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{p.name}</h3>
        <p className="mt-1 text-muted">{p.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
        {p.roadmap && (
          <ol className="mt-5 space-y-2">
            {p.roadmap.slice(0, 3).map((r, k) => (
              <li key={r.step} className="flex items-center gap-3 text-sm text-muted">
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line font-mono text-[0.6rem] text-subtle">{k + 1}</span>
                {r.step}
              </li>
            ))}
          </ol>
        )}
        <Link href={`/projects/${p.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline hover:underline-offset-4">
          Follow the build <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </motion.article>
  );
}

/** Deployed projects as large alternating cards, then in-development work side by side. */
export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const live = projects.filter((p) => p.status === "Live");
  const lab = projects.filter((p) => p.status !== "Live");
  return (
    <div>
      <div className="space-y-8 sm:space-y-10">
        {live.map((p, i) => (
          <FeatureCard key={p.slug} p={p} i={i} />
        ))}
      </div>
      {lab.length > 0 && (
        <div className="mt-20">
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-amber-300 light:text-amber-700">
            <span className="h-px w-8 bg-[linear-gradient(90deg,currentColor,transparent)]" aria-hidden="true" />
            In the lab — building now
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            {lab.map((p, i) => (
              <LabCard key={p.slug} p={p} i={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
