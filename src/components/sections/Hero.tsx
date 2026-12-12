import { ArrowDownRight, ArrowRight, Download, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { LinkButton } from "@/components/ui/Button";
import { RoleTicker } from "@/components/hero/RoleTicker";
import { PortraitCard } from "@/components/hero/PortraitCard";
import { HeroIntro } from "@/components/hero/HeroIntro";
import { ParticleName } from "@/components/hero/ParticleName";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { Magnetic } from "@/components/fx/Magnetic";
import { Scramble } from "@/components/fx/Scramble";
import { CV_DOWNLOAD_NAME, CV_URL, type CvInfo } from "@/lib/cv";
import { getSocials } from "@/lib/socials";
import { projects } from "@/data/projects";

export function Hero({ cv }: { cv: CvInfo }) {
  const socials = getSocials().filter((s) => !s.href.startsWith("tel:"));
  const live = projects.filter((p) => p.status === "Live").length;
  const building = projects.filter((p) => p.status === "In development").length;

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-28 sm:pt-32" aria-label="Introduction">
      <HeroBackdrop />

      <div className="container-page">
        {/* status row */}
        <HeroIntro delay={0.1}>
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
            <p className="glass inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              <Scramble text="Available for work · Remote" delay={2.6} />
            </p>
            <p className="hidden items-center gap-2 sm:flex">
              <MapPin className="size-3.5" /> {site.location}
            </p>
          </div>
        </HeroIntro>

        {/* giant interactive name */}
        <div className="relative mt-8 sm:mt-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.35em] text-subtle">
            <Scramble text={`Hi, I'm ${site.name}`} delay={2.7} />
          </p>
          <h1 className="sr-only">
            {site.name} — {site.title}
          </h1>
          <ParticleName text="ZAHID" className="block h-[24vw] max-h-[19rem] min-h-[7rem] w-full touch-pan-y" />
          <p className="pointer-events-none absolute -bottom-2 right-0 hidden font-mono text-[0.65rem] uppercase tracking-[0.3em] text-subtle md:block">
            ↖ move your cursor through it · click to burst
          </p>
        </div>

        <div className="mt-10 grid items-start gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div>
            <p className="text-balance text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-[3.6rem]">
              <HeroIntro headline={site.headline} highlight={["ai", "real", "users."]} />
            </p>

            <HeroIntro delay={0.6}>
              <p className="mt-6 text-lg text-muted sm:text-xl">
                <span className="font-medium text-fg">{site.title}</span> — <RoleTicker roles={site.roles} />
              </p>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{site.intro}</p>
            </HeroIntro>

            <HeroIntro delay={0.8}>
              <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center">
                <Magnetic>
                  <LinkButton href="#projects" size="lg" data-cursor="Explore">
                    See my live projects <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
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
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {socials.map(({ href, label, Icon }) => (
                  <Magnetic key={label} strength={0.25}>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      <Icon className="size-4" /> {label}
                    </a>
                  </Magnetic>
                ))}
              </div>
            </HeroIntro>

            {/* live counters */}
            <HeroIntro delay={1}>
              <dl className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface">
                {[
                  { v: String(live), l: "Live products" },
                  { v: String(building), l: "In the lab" },
                  { v: "5th", l: "Semester · SE" },
                ].map((s) => (
                  <div key={s.l} className="px-4 py-4 sm:px-6">
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-subtle">{s.l}</dt>
                    <dd className="mt-1 text-2xl font-semibold tracking-tight text-gradient sm:text-3xl">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </HeroIntro>
          </div>

          <HeroIntro delay={0.35} y={40}>
            <PortraitCard />
          </HeroIntro>
        </div>
      </div>
    </section>
  );
}
