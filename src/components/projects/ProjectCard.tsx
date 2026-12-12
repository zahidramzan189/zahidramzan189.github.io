import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projectThumbnail, type Project } from "@/data/projects";
import { ProjectCover } from "./ProjectCover";
import { TrafficVisual } from "@/components/showcase/TrafficVisual";
import { AgentVisual } from "@/components/showcase/AgentVisual";
import { Badge } from "@/components/ui/Badge";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { showPlaceholders } from "@/config/site";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const thumb = projectThumbnail(project);
  const { live, github } = project.links ?? {};
  return (
    <SpotlightCard className="group @container h-full overflow-hidden p-0">
      <div className="flex h-full flex-col @2xl:flex-row">
      <Link href={`/projects/${project.slug}`} data-cursor="View" className="relative block aspect-[16/9] shrink-0 overflow-hidden rounded-t-[1.25rem] @2xl:aspect-auto @2xl:min-h-80 @2xl:w-[55%] @2xl:rounded-r-none @2xl:rounded-l-[1.25rem]" aria-label={`${project.name} — view project details`}>
        {thumb ? (
          <Image src={thumb} alt="" fill sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        ) : project.slug === "traffic-detection" ? (
          <TrafficVisual className="absolute inset-0 h-full w-full" />
        ) : project.slug === "ai-pc-agent" ? (
          <AgentVisual className="absolute inset-0 h-full w-full" />
        ) : (
          <ProjectCover project={project} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        )}
        <span className="absolute left-4 top-4 font-mono text-xs text-white/70">{String(index + 1).padStart(2, "0")}</span>
        {project.status && (
          <span className="absolute right-3 top-3">
            <Badge tone={project.status === "Live" ? "live" : "default"} className="glass">
              {project.status === "Live" && <span className="size-1.5 rounded-full bg-emerald-400" />}
              {project.status}
            </Badge>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 @2xl:p-8">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent-3">{project.category}</p>
          {project.draft && showPlaceholders && <Badge tone="warn">draft</Badge>}
        </div>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.name}
          </Link>
        </h3>
        <p className="text-sm text-subtle">{project.subtitle}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>

        {project.stack && project.stack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.stack.slice(0, 5).map((t) => (
              <li key={t} className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[0.68rem] text-muted">
                {t}
              </li>
            ))}
            {project.stack.length > 5 && <li className="px-1 py-0.5 font-mono text-[0.68rem] text-subtle">+{project.stack.length - 5}</li>}
          </ul>
        )}

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-6">
          <Link href={`/projects/${project.slug}`} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-fg px-4 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
            View details <ArrowUpRight className="size-4" />
          </Link>
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm text-fg transition-colors hover:bg-surface-strong">
              <ExternalLink className="size-3.5" /> Live app
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm text-fg transition-colors hover:bg-surface-strong">
              <GithubIcon className="size-3.5" /> GitHub
            </a>
          )}
        </div>
      </div>
      </div>
    </SpotlightCard>
  );
}
