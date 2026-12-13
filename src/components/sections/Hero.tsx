import { ArrowRight, ArrowDownRight, Download, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { LinkButton } from "@/components/ui/Button";
import { RoleTicker } from "@/components/hero/RoleTicker";
import { PortraitCard } from "@/components/hero/PortraitCard";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { NeuralCanvas } from "@/components/hero/NeuralCanvas";
import { AnimatedName } from "@/components/hero/AnimatedName";
import { CountUp } from "@/components/hero/CountUp";
import { Enter } from "@/components/hero/Enter";
import { Magnetic } from "@/components/fx/Magnetic";
import { CV_DOWNLOAD_NAME, CV_URL, type CvInfo } from "@/lib/cv";
import { getSocials } from "@/lib/socials";
import { projects } from "@/data/projects";

export function Hero({ cv }: { cv: CvInfo }) {
  // Compact icon links in the hero: the channels a recruiter actually uses.
  const socials = getSocials().filter((s) => ["Email", "LinkedIn", "GitHub", "Fiverr"].includes(s.label));
  const live = projects.filter((p) => p.status === "Live").length;
  const [first, ...rest] = site.name.split(" ");

  const stats = [
    { v: String(live), l: "Apps deployed" },
    { v: "4", l: "ML models in MediNet" },
    { v: "0.95", l: "ROC-AUC · credit model" },
  ];

  return (
    <section className="relative isolate overflow-hidden" aria-label="Introduction">
      <HeroBackdrop />
      <NeuralCanvas className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-70 [mask-image:radial-gradient(ellipse_at_30%_40%,#000_20%,transparent_75%)]" />

      <div className="container-page flex min-h-[100svh] flex-col justify-center pb-14 pt-28 lg:pb-16 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div>
            <Enter delay={0}>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                <p className="glass inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  {site.availability}
                </p>
                <p className="inline-flex items-center gap-1.5 text-subtle">
                  <MapPin className="size-3.5" /> {site.location}
                </p>
              </div>
            </Enter>

            <h1 className="mt-7 text-[clamp(3rem,8.4vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
              <AnimatedName first={first} last={rest.join(" ")} />
            </h1>

            <Enter delay={0.55}>
              <p className="mt-5 text-lg text-muted sm:text-2xl">
                <span className="font-medium text-fg">{site.title}</span>
                <span className="mx-2 text-subtle">/</span>
                <RoleTicker roles={site.roles} />
              </p>
            </Enter>

            <Enter delay={0.7}>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                <span className="text-fg">{site.headline}</span> {site.intro}
              </p>
            </Enter>

            <Enter delay={0.85}>
              <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
                <Magnetic>
                  <LinkButton href="#projects" size="lg" data-cursor="Explore">
                    View my work <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </LinkButton>
                </Magnetic>
                <Magnetic>
                  {cv.available ? (
                    <LinkButton href={CV_URL} download={CV_DOWNLOAD_NAME} variant="secondary" size="lg">
                      <Download className="size-4" /> Download CV
                    </LinkButton>
                  ) : (
                    <LinkButton href="#contact" variant="secondary" size="lg">
                      Let&apos;s talk <ArrowDownRight className="size-4" />
                    </LinkButton>
                  )}
                </Magnetic>
                <div className="flex items-center gap-2 xs:ml-2">
                  {socials.map(({ href, label, Icon }) => (
                    <Magnetic key={label} strength={0.3}>
                      <a
                        href={href}
                        aria-label={label}
                        title={label}
                        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="grid size-11 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
                      >
                        <Icon className="size-[1.1rem]" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </Enter>

            <Enter delay={1}>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                {stats.map((s, i) => (
                  <div key={s.l} className="px-4 py-3.5 sm:px-5">
                    <dd className="text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">
                      <CountUp value={s.v} delay={1 + i * 0.15} />
                    </dd>
                    <dt className="mt-0.5 text-[0.7rem] leading-snug text-subtle sm:text-xs">{s.l}</dt>
                  </div>
                ))}
              </dl>
            </Enter>
          </div>

          <Enter delay={0.3} y={40}>
            <PortraitCard />
          </Enter>
        </div>
      </div>
    </section>
  );
}
