import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { Reveal } from "@/components/animations/Reveal";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/Badge";

/** LinkedIn-style profile card + networking CTA. Links out only; no scraping. */
export function LinkedinSection() {
  const url = site.links.linkedin;
  return (
    <section id="linkedin" className="relative py-16 sm:py-24" aria-label="LinkedIn">
      <div className="container-page">
        <Reveal>
          <div className="card grid overflow-hidden p-0 md:grid-cols-[1fr_1.15fr]">
            {/* profile card */}
            <div className="relative border-b border-line md:border-b-0 md:border-r">
              <div className="h-28 bg-[linear-gradient(120deg,#0a66c2,#3f5ff0_45%,#7c4ddb)] opacity-90" aria-hidden="true">
                <div className="h-full w-full bg-grid opacity-40" />
              </div>
              <div className="px-7 pb-8">
                <div className="relative z-10 -mt-12 size-24 overflow-hidden rounded-full border-4 border-bg-elev bg-bg-elev shadow-xl">
                  <Image src="/images/portrait/portrait-profile.webp" alt={`${site.name} profile photo`} width={192} height={192} className="size-full object-cover" />
                </div>
                <p className="mt-4 text-xl font-semibold tracking-tight">{site.name}</p>
                <p className="text-sm text-muted">{site.roles.join(" | ")}</p>
                {site.location && <p className="mt-1 text-sm text-subtle">{site.location}</p>}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col justify-center gap-6 p-7 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#0a66c2] text-white">
                  <LinkedinIcon className="size-5" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Let&apos;s connect</p>
                {!url && <PlaceholderTag />}
              </div>
              <h2 className="text-balance text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">Grow the network, share the work.</h2>
              <p className="leading-relaxed text-muted">{site.linkedinIntro}</p>
              {url ? (
                <LinkButton href={url} className="self-start bg-[linear-gradient(135deg,#0a66c2,#3f5ff0)]">
                  <LinkedinIcon className="size-4" /> Connect with me <ArrowUpRight className="size-4" />
                </LinkButton>
              ) : (
                <p className="text-sm text-amber-500">Add links.linkedin in src/config/site.ts to show the Connect button.</p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
