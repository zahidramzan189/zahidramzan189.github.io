import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Scramble } from "@/components/fx/Scramble";
import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  eyebrow: string;
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
};

export function Section({ id, eyebrow, index, title, description, children, className, align = "left" }: Props) {
  return (
    <section id={id} className={cn("relative py-24 sm:py-32", className)} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container-page">
        <header className={cn("mb-12 max-w-3xl sm:mb-16", align === "center" && "mx-auto text-center")}>
          <Reveal>
            <p className={cn("mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-3", align === "center" && "justify-center")}>
              {index && <span className="text-subtle">{index}</span>}
              <span className="h-px w-8 bg-[linear-gradient(90deg,var(--accent-3),transparent)]" aria-hidden="true" />
              <Scramble text={eyebrow} />
            </p>
          </Reveal>
          <Reveal delay={0.05} y={40}>
            <h2 id={id ? `${id}-title` : undefined} className="text-balance text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-[3.4rem] sm:leading-[1.02]">
              {title}
            </h2>
          </Reveal>
          {description && (
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">{description}</p>
            </Reveal>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
