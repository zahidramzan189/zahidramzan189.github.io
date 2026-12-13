import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectShowcase } from "@/components/showcase/ProjectShowcase";

export function Projects({ index }: { index?: string }) {
  return (
    <Section
      id="projects"
      index={index}
      eyebrow="Selected work"
      title={<>Deployed, <span className="text-gradient">not just demoed.</span></>}
      description="Three machine-learning apps you can open and try right now, plus two larger builds in progress. Every screenshot is captured from the running app."
    >
      <ProjectShowcase projects={projects} />
      <div className="mt-12 flex justify-center">
        <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm text-muted transition-colors hover:text-fg">
          All projects in one view <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </Section>
  );
}
