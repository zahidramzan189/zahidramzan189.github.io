import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck, Briefcase, Flag, Rocket } from "lucide-react";
import { showPlaceholders } from "@/config/site";
import { journey, type JourneyEntry } from "@/data/journey";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { Badge, PlaceholderTag } from "@/components/ui/Badge";
import { TimelineLine } from "@/components/animations/TimelineLine";
import { cn, visible } from "@/lib/utils";

const kindMeta: Record<JourneyEntry["kind"], { label: string; Icon: typeof Rocket }> = {
  milestone: { label: "Learning", Icon: Flag },
  project: { label: "Project", Icon: Rocket },
  achievement: { label: "Achievement", Icon: Award },
  experience: { label: "Experience", Icon: Briefcase },
  certification: { label: "Certification", Icon: BadgeCheck },
};

export function Journey({ index }: { index?: string }) {
  const items = visible(journey, showPlaceholders);
  if (items.length === 0) return null;
  return (
    <Section id="journey" index={index} eyebrow="Engineering journey" title={<>Milestones, <span className="text-gradient">one build at a time.</span></>}>
      <div className="relative">
        <TimelineLine />
        <ol className="space-y-10">
          {items.map((e, i) => {
            const { label, Icon } = kindMeta[e.kind];
            const left = i % 2 === 0;
            return (
              <li key={i} className="relative grid md:grid-cols-2 md:gap-16">
                <span className="absolute left-4 top-6 z-10 grid size-8 -translate-x-1/2 place-items-center rounded-full border border-line-strong bg-bg text-accent shadow-[0_0_0_6px_var(--bg)] md:left-1/2">
                  <Icon className="size-4" />
                </span>
                <Reveal className={cn("pl-12 md:pl-0", left ? "md:col-start-1 md:text-right" : "md:col-start-2")} y={20}>
                  <article className={cn("card inline-block w-full p-6 text-left", e.placeholder && "placeholder-outline")}>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="accent">{label}</Badge>
                      <span className="font-mono text-xs text-subtle">{e.date}</span>
                      {e.placeholder && <PlaceholderTag />}
                    </div>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight">{e.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{e.description}</p>
                    {e.href && (
                      <Link href={e.href} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline hover:underline-offset-4">
                        See the project <ArrowUpRight className="size-4" />
                      </Link>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
