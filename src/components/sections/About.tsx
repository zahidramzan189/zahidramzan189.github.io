import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { site, showPlaceholders } from "@/config/site";
import { about } from "@/data/profile";
import { education } from "@/data/education";
import { Section } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { PlaceholderTag } from "@/components/ui/Badge";
import { cn, visible } from "@/lib/utils";

export function About({ index }: { index?: string }) {
  const blocks = visible(about.blocks, showPlaceholders);
  const schools = visible(education, showPlaceholders);

  return (
    <Section id="about" index={index} eyebrow="About me" title={<>Turning data into <span className="text-gradient">working software.</span></>}>
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <Reveal className="card p-7 sm:p-9">
          <p className="text-balance text-2xl font-semibold leading-snug tracking-[-0.03em] sm:text-[1.9rem]">
            Most student projects end in a notebook. Mine end as <span className="text-gradient">deployed apps</span> with sign-in, a real database and a
            model behind an API.
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">{about.introduction}</p>
          {site.location && (
            <p className="mt-5 flex items-center gap-1.5 text-sm text-subtle">
              <MapPin className="size-4" /> {site.location} · open to remote
            </p>
          )}
          <div className="mt-7 border-t border-line pt-6">
            <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-subtle">
              <Sparkles className="size-3.5 text-accent" /> Focus areas
            </p>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map((i) => (
                <li key={i} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {schools.map((e) => (
          <Reveal key={e.degree} delay={0.1} className={cn("card relative overflow-hidden p-7 sm:p-9", e.placeholder && "placeholder-outline")}>
            <div className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(109_139_255/0.22),transparent)]" aria-hidden="true" />
            <div className="relative">
              <div className="grid size-11 place-items-center rounded-xl border border-line bg-surface-strong text-accent">
                <GraduationCap className="size-5" />
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-subtle">Education</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{e.degree}</h3>
              <p className="mt-1 text-muted">{e.institution}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] text-muted">{e.period}</span>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[0.68rem] text-accent">{e.status}</span>
                {e.placeholder && <PlaceholderTag />}
              </div>
              {e.subjects && (
                <>
                  <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-subtle">Relevant courses</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {e.subjects.map((s) => (
                      <li key={s} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <Stagger className="mt-6 grid gap-6 md:grid-cols-3">
        {blocks.map((b, k) => (
          <StaggerItem key={b.title} className="h-full">
            <SpotlightCard className={cn("h-full p-7", b.placeholder && "placeholder-outline")}>
              <span className="font-mono text-xs text-subtle">0{k + 1}</span>
              <div className="mt-3 flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
                {b.placeholder && <PlaceholderTag />}
              </div>
              <p className="mt-3 leading-relaxed text-muted">{b.body}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
