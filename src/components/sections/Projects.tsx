import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectStack } from "@/components/showcase/ProjectStack";

export function Projects({ index }: { index?: string }) {
  return (
    <Section
      id="projects"
      index={index}
      eyebrow="Selected work"
      title={<>Real products. <span className="text-gradient">Real users. Live right now.</span></>}
      description="Three AI products running in production — click any of them and sign up yourself — plus two ambitious builds I'm working on today. Every screenshot below is captured from the live app."
    >
      <ProjectStack projects={projects} />
      <div className="mt-10 flex justify-center">
        <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm text-muted transition-colors hover:text-fg">
          All projects in one view <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </Section>
  );
}
