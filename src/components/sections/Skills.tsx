import Link from "next/link";
import { Brain, Code, Globe, Layers, Server, Type, Wrench, Terminal } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { getProject } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const icons: Record<SkillCategory["icon"], typeof Brain> = {
  code: Code,
  brain: Brain,
  text: Type,
  python: Terminal,
  layers: Layers,
  wrench: Wrench,
  globe: Globe,
  server: Server,
};

// Bento layout: wider cards for the larger categories.
const spans: Record<string, string> = {
  ml: "md:col-span-2",
  nlp: "md:col-span-2 lg:col-span-1",
  web: "md:col-span-2",
  tools: "md:col-span-2 lg:col-span-3",
};

export function Skills({ index }: { index?: string }) {
  return (
    <Section
      id="skills"
      index={index} eyebrow="Technical skills"
      title={<>The toolkit behind <span className="text-gradient">the models.</span></>}
      description="No percentage bars. Skills marked with a dot link to a project where you can see them in use."
    >
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {skillCategories.map((cat) => {
          const Icon = icons[cat.icon];
          return (
            <StaggerItem key={cat.id} className={cn("h-full", spans[cat.id])}>
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-[linear-gradient(135deg,rgb(109_139_255/0.18),rgb(167_139_250/0.08))] text-accent">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold tracking-tight">{cat.title}</h3>
                    <p className="text-sm text-subtle">{cat.blurb}</p>
                  </div>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {cat.skills.map((s) => {
                    const evidence = s.projects?.map(getProject).filter(Boolean);
                    const first = evidence?.[0];
                    const chip = "inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-sm text-fg/90 transition-all";
                    return (
                      <li key={s.name}>
                        {first ? (
                          <Link
                            href={`/projects/${first.slug}`}
                            title={`Used in ${evidence!.map((p) => p!.name).join(", ")}`}
                            className={cn(chip, "hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--accent-3)_45%,var(--border))] hover:text-fg")}
                          >
                            <span className="size-1.5 rounded-full bg-accent-3 shadow-[0_0_8px_var(--accent-3)]" aria-hidden="true" />
                            {s.name}
                            <span className="sr-only"> — used in {evidence!.map((p) => p!.name).join(", ")}</span>
                          </Link>
                        ) : (
                          <span className={chip}>{s.name}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
