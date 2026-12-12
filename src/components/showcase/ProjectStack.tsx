"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, ExternalLink, Hammer } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";
import { Magnetic } from "@/components/fx/Magnetic";

function Card({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  // As later cards arrive, earlier ones shrink, tilt back and dim.
  const start = i / total;
  const desk = () => typeof window !== "undefined" && window.innerWidth >= 1024;
  const k = (v: number) => (v <= start ? 0 : Math.min(1, (v - start) / (1 - start || 1)));
  const scale = useTransform(progress, (v) => (desk() ? 1 - k(v) * (total - i) * 0.045 : 1));
  const rotateX = useTransform(progress, (v) => (desk() ? k(v) * (total - i) * 2.2 : 0));
  const dim = useTransform(progress, (v) => (desk() && i !== total - 1 ? Math.min(1, Math.max(0, (v - start) / (1.2 / total))) * 0.55 : 0));
  const live = p.status === "Live";

  return (
    <div className="relative py-4 lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:items-center lg:py-20 lg:[padding-top:var(--pt)]" style={{ ["--pt" as string]: `calc(5.5rem + ${i * 1.1}rem)` }}>
      <motion.article
        style={{ scale, rotateX, transformOrigin: "50% 0%", transformPerspective: 1600 }}
        className="relative w-full overflow-hidden rounded-[2rem] border border-line bg-bg-elev shadow-[0_-30px_80px_-40px_rgb(0_0_0/0.8)]"
      >
        {/* tinted backdrop */}
        <div
          className="absolute inset-0 -z-0"
          style={{ background: `radial-gradient(90% 120% at 100% 0%, hsl(${p.hue} 85% 50% / 0.18), transparent 55%), radial-gradient(60% 80% at 0% 100%, hsl(${(p.hue + 50) % 360} 85% 55% / 0.10), transparent 60%)` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" aria-hidden="true" />
        <span className="pointer-events-none absolute -right-4 -top-10 select-none text-[13rem] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_var(--border-strong)] sm:text-[18rem]" aria-hidden="true">
          {String(i + 1).padStart(2, "0")}
        </span>

        <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12 lg:p-12">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em] ${live ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300 light:text-emerald-700" : "border-amber-400/30 bg-amber-400/10 text-amber-300 light:text-amber-700"}`}>
                {live ? <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse-ring" /> : <Hammer className="size-3" />}
                {live ? "Live in production" : "In development"}
              </span>
              <span className="rounded-full border border-line px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">{p.category}</span>
            </div>
            <h3 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">{p.name}</h3>
            <p className="mt-2 text-lg text-muted">{p.subtitle}</p>
            {p.tagline && <p className="mt-5 text-xl font-medium leading-snug tracking-tight text-fg sm:text-2xl">“{p.tagline}”</p>}
            <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>

            {p.highlights && (
              <dl className="mt-7 grid grid-cols-3 gap-3">
                {p.highlights.map((h) => (
                  <div key={h.label} className="rounded-xl border border-line bg-surface p-3">
                    <dd className="text-lg font-semibold tracking-tight sm:text-2xl" style={{ color: `hsl(${p.hue} 90% 68%)` }}>
                      {h.value}
                    </dd>
                    <dt className="mt-0.5 text-[0.7rem] leading-tight text-subtle">{h.label}</dt>
                  </div>
                ))}
              </dl>
            )}
            {p.roadmap && (
              <ol className="mt-7 space-y-2">
                {p.roadmap.slice(0, 4).map((r, k) => (
                  <li key={r.step} className="flex items-center gap-3 text-sm text-muted">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line font-mono text-[0.6rem] text-subtle">{k + 1}</span>
                    {r.step}
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link href={`/projects/${p.slug}`} data-cursor="Open" className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
                  {live ? "Case study" : "Follow the build"} <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
              {p.links?.live && (
                <Magnetic>
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-fg transition-colors hover:bg-surface-strong">
                    <ExternalLink className="size-4" /> Open live app
                  </a>
                </Magnetic>
              )}
            </div>
          </div>
          <Link href={`/projects/${p.slug}`} data-cursor="View" aria-label={`${p.name} case study`} className="block">
            <ProjectVisual project={p} priority={i === 0} />
          </Link>
        </div>
        <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
    </div>
  );
}

/** Full-screen project cards that pin, stack and recede as you scroll. */
export function ProjectStack({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <Card key={p.slug} p={p} i={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
