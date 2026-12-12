import type { Metadata } from "next";
import { projects, projectCategories } from "@/data/projects";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Live AI products and in-progress builds by Zahid Ramzan: MediNet, ShelfScanner, Credit Risk Engine, Traffic Detection System and an AI agent that controls a PC.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="relative isolate pb-24 pt-32 sm:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-grid [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" aria-hidden="true" />
      <div className="container-page">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-3">Projects</p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
            My work, <span className="text-gradient">in one place.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">Three live AI products and two builds in progress. Filter by area, then open any project for the full case study.</p>
        </Reveal>
        <div className="mt-14">
          <ProjectsGrid categories={projectCategories}>
            {projects.map((p, i) => (
              <div key={p.slug} data-category={p.category} data-span={p.slug === "medinet" ? "wide" : undefined} className="h-full">
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </ProjectsGrid>
        </div>
      </div>
    </div>
  );
}
