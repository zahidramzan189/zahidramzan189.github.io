import { GraduationCap } from "lucide-react";
import { showPlaceholders } from "@/config/site";
import { education } from "@/data/education";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { Badge, PlaceholderTag } from "@/components/ui/Badge";
import { cn, visible } from "@/lib/utils";

export function Education({ index }: { index?: string }) {
  const items = visible(education, showPlaceholders);
  if (items.length === 0) return null;
  return (
    <Section id="education" index={index} eyebrow="Education" title={<>Academic <span className="text-gradient">foundation.</span></>}>
      <ol className="relative space-y-6 border-l border-line pl-8 sm:pl-10">
        {items.map((e, i) => (
          <Reveal as="li" key={i} delay={i * 0.08} className="relative">
            <span className="absolute -left-[calc(2rem+1px)] top-7 grid size-8 -translate-x-1/2 place-items-center rounded-full border border-line-strong bg-bg text-accent sm:-left-[calc(2.5rem+1px)]">
              <GraduationCap className="size-4" />
            </span>
            <article className={cn("card p-6 sm:p-8", e.placeholder && "placeholder-outline")}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{e.degree}</h3>
                  <p className="mt-1 text-muted">{e.institution}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{e.period}</Badge>
                  <Badge tone="accent">{e.status}</Badge>
                  {e.placeholder && <PlaceholderTag />}
                </div>
              </div>
              {e.subjects && e.subjects.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Relevant subjects</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {e.subjects.map((s) => (
                      <li key={s} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-sm text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {e.achievements && e.achievements.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Achievements</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-accent">
                    {e.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
