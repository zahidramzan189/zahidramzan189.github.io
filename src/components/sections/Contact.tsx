import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactTiles } from "@/components/contact/ContactTiles";
import { getSocials } from "@/lib/socials";

export function Contact({ index }: { index?: string }) {
  const channels = getSocials();

  return (
    <Section
      id="contact"
      index={index}
      eyebrow="Contact"
      title={<>Have a role, project or idea? <span className="text-gradient">Let&apos;s talk.</span></>}
      description="Email or WhatsApp reach me fastest. You can also connect on LinkedIn, or write a message below and it opens ready to send."
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex min-w-0 flex-col gap-4">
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
        <Reveal delay={0.1} className="min-w-0">
          <ContactForm direct={{ email: site.links.email, whatsapp: site.links.whatsapp }} />
        </Reveal>
      </div>
    </Section>
  );
}
