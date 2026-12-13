import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { GrowLine } from "@/components/animations/GrowLine";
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
    <section id={id} className={cn("relative py-20 sm:py-24", className)} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container-page">
        <header className={cn("mb-10 max-w-3xl sm:mb-14", align === "center" && "mx-auto text-center")}>
          <Reveal>
            <p className={cn("mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-3", align === "center" && "justify-center")}>
              {index && <span className="text-subtle">{index}</span>}
              <GrowLine />
              <span>{eyebrow}</span>
            </p>
          </Reveal>
          <Reveal delay={0.05} y={32}>
            <h2 id={id ? `${id}-title` : undefined} className="text-balance text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-[3.2rem] sm:leading-[1.04]">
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
