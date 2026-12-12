import Image from "next/image";
import { MapPin, Sparkles } from "lucide-react";
import { site, showPlaceholders } from "@/config/site";
import { about } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollWords } from "@/components/fx/ScrollWords";
import { PlaceholderTag } from "@/components/ui/Badge";
import { cn, visible } from "@/lib/utils";

export function About({ index }: { index?: string }) {
  const blocks = visible(about.blocks, showPlaceholders);
  return (
    <Section id="about" index={index} eyebrow="About me" title={<>Turning data into <span className="text-gradient">working software.</span></>}>
      <ScrollWords
        className="mb-16 max-w-5xl text-balance text-2xl font-semibold leading-[1.25] tracking-[-0.03em] sm:text-4xl lg:text-[2.9rem]"
        highlight={["deployed", "production", "users", "ships"]}
        text="Most student projects end in a notebook. Mine end in production — deployed apps with sign-in, real data and real users. I design the model, the API and the interface together, so the AI actually ships."
      />
      {/* Wide executive portrait with overlay */}
      <Reveal>
        <figure className="card relative overflow-hidden p-0">
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[16/7.5]">
            <Image
              src="/images/portrait/portrait-wide.webp"
              alt={`${site.name} in a navy suit against a dark studio background`}
              fill
              sizes="(min-width: 1216px) 1152px, 100vw"
              className="object-cover object-[18%_20%] sm:object-[0%_30%]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(5_7_13/0.6),transparent_40%)] sm:bg-[linear-gradient(to_right,transparent_35%,rgb(5_7_13/0.75)_70%,rgb(5_7_13/0.9))]" aria-hidden="true" />
          </div>
          <figcaption className="relative bg-[#070b16] p-6 sm:absolute sm:inset-y-0 sm:bg-transparent sm:left-auto sm:right-0 sm:flex sm:w-[48%] sm:flex-col sm:justify-center sm:p-10 lg:p-14">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-cyan-300">Hello, I&apos;m</p>
            <p className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">{site.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">{about.introduction}</p>
            {site.location && (
              <p className="mt-4 flex items-center gap-1.5 text-sm text-white/60">
                <MapPin className="size-4" /> {site.location}
              </p>
            )}
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Reveal className="card p-7 lg:row-span-2">
          <div className="mb-5 grid size-10 place-items-center rounded-xl border border-line bg-surface-strong text-accent">
            <Sparkles className="size-5" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight">Technical interests</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {about.interests.map((i) => (
              <li key={i} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg">
                {i}
              </li>
            ))}
          </ul>
        </Reveal>

        <Stagger className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          {blocks.map((b) => (
            <StaggerItem key={b.title} className={cn("card p-7", b.placeholder && "placeholder-outline")}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
                {b.placeholder && <PlaceholderTag />}
              </div>
              <p className="mt-3 leading-relaxed text-muted">{b.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
