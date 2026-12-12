"use client";

import type { Project } from "@/data/projects";
import { BrowserFrame } from "./BrowserFrame";
import { TrafficVisual } from "./TrafficVisual";
import { AgentVisual } from "./AgentVisual";

/** Real screenshots in a live browser frame, or a labelled concept animation for projects still being built. */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.screenshots?.length) return <BrowserFrame shots={project.screenshots} url={project.links?.live} hue={project.hue} priority={priority} />;

  const Concept = project.slug === "traffic-detection" ? TrafficVisual : project.slug === "ai-pc-agent" ? AgentVisual : null;
  return (
    <div className="relative">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] blur-3xl" style={{ background: `radial-gradient(closest-side, hsl(${project.hue} 90% 55% / 0.4), transparent)` }} aria-hidden="true" />
      <div className="relative overflow-hidden rounded-2xl p-px">
        <div className="conic-border absolute inset-[-50%]" style={{ ["--c1" as string]: `hsl(${project.hue} 95% 65%)` }} aria-hidden="true" />
        <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-[#0b0f1a]">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#111727] px-3 py-2.5">
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-amber-300">
              <span className="size-1.5 animate-pulse rounded-full bg-amber-400" /> Concept preview · in development
            </span>
          </div>
          <div className="relative aspect-[1264/665]">{Concept ? <Concept className="absolute inset-0 h-full w-full" /> : null}</div>
        </div>
      </div>
    </div>
  );
}
