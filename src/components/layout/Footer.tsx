import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { getSocials } from "@/lib/socials";
import { site } from "@/config/site";
import { Year } from "./Year";
import type { NavItem } from "./Navbar";

export function Footer({ items }: { items: NavItem[] }) {
  const socials = getSocials();

  return (
    <footer className="relative border-t border-line">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent),transparent)] opacity-60" aria-hidden="true" />
      <div className="overflow-hidden px-4 pt-16" aria-hidden="true">
        <p className="footer-giant select-none whitespace-nowrap pb-[0.08em] text-center text-[clamp(3rem,12vw,11rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          Let’s build.
        </p>
      </div>
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] font-mono text-xs font-bold text-white">{site.initials}</span>
              <span className="font-semibold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {site.title}. {site.headline}
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {items.map((i) => (
              <Link key={i.id} href={`/#${i.id}`} className="text-muted transition-colors hover:text-fg">
                {i.label}
              </Link>
            ))}
            <Link href="/projects" className="text-muted transition-colors hover:text-fg">
              All projects
            </Link>
          </nav>
        </div>
        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-subtle">
            © <Year /> {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={label} className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg">
                <Icon className="size-4" />
              </a>
            ))}
            <a href="#top" aria-label="Back to top" className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg">
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
