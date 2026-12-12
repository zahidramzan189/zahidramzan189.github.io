import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactTiles } from "@/components/contact/ContactTiles";
import { Magnetic } from "@/components/fx/Magnetic";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { getSocials } from "@/lib/socials";

export function Contact({ index }: { index?: string }) {
  const channels = getSocials();
  const wa = channels.find((c) => c.label === "WhatsApp");

  return (
    <Section
      id="contact"
      index={index}
      eyebrow="Contact"
      title={<>Have a role, project or idea? <span className="text-gradient">Let&apos;s talk.</span></>}
      description="WhatsApp is the fastest way to reach me. Email, call or connect on LinkedIn, or write a message below and it opens ready to send."
    >
      {/* Big WhatsApp call-to-action */}
      {wa && (
        <Reveal>
          <div className="relative mb-6 overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-[linear-gradient(120deg,rgb(18_140_126/0.25),rgb(37_211_102/0.08)_45%,transparent)] p-7 sm:p-10">
            <div className="aurora absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(37_211_102/0.35),transparent)] blur-2xl" aria-hidden="true" />
            <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300 light:text-emerald-700">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  Online · usually replies within an hour
                </p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">Message me on WhatsApp</p>
                <p className="mt-1 font-mono text-lg text-muted sm:text-xl">{site.links.phone}</p>
              </div>
              <Magnetic>
                <a
                  href={wa.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Chat"
                  className="relative inline-flex h-14 items-center gap-3 rounded-full bg-[#25d366] px-7 text-base font-semibold text-[#06281a] shadow-[0_16px_50px_-12px_rgb(37_211_102/0.8)] transition-transform hover:-translate-y-0.5"
                >
                  <span className="wa-ring absolute inset-0 rounded-full" aria-hidden="true" />
                  <WhatsappIcon className="size-6" /> Start a chat
                </a>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      )}

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col gap-4">
          <ContactTiles items={channels.map(({ href, label, value }) => ({ href, label, value }))} />
          {site.location && (
            <Reveal className="card flex items-center gap-4 p-5">
              <span className="grid size-12 place-items-center rounded-2xl border border-line bg-surface-strong text-accent">
                <MapPin className="size-5" />
              </span>
              <span>
                <span className="block font-mono text-xs uppercase tracking-[0.18em] text-subtle">Based in</span>
                <span className="block font-medium">{site.location} · open to remote</span>
              </span>
            </Reveal>
          )}
        </div>
        <Reveal delay={0.1}>
          <ContactForm direct={{ email: site.links.email, whatsapp: site.links.whatsapp }} />
        </Reveal>
      </div>
    </Section>
  );
}
