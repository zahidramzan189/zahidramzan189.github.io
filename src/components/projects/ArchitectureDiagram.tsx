import type { Project } from "@/data/projects";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";

/**
 * Layered system diagram rendered from data: each layer is a column,
 * connected left-to-right (top-to-bottom on mobile) by animated flow lines.
 */
export function ArchitectureDiagram({ layers }: { layers: NonNullable<Project["architecture"]> }) {
  return (
    <div className="card relative overflow-hidden p-5 sm:p-8">
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_80%)]" aria-hidden="true" />
      <Stagger className="relative grid gap-4 md:gap-0" stagger={0.12}>
        <div className="grid gap-4 md:grid-flow-col md:auto-cols-fr md:gap-10">
          {layers.map((layer, i) => (
            <StaggerItem key={layer.title} className="relative">
              <div className="h-full rounded-2xl border border-line bg-bg-elev/80 p-4 backdrop-blur">
                <p className="mb-3 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-accent-3">
                  <span className="grid size-5 place-items-center rounded-md border border-line text-[0.6rem] text-subtle">{i + 1}</span>
                  {layer.title}
                </p>
                <ul className="space-y-2">
                  {layer.items.map((it) => (
                    <li key={it} className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg/90">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
              {i < layers.length - 1 && (
                <>
                  {/* desktop connector */}
                  <span className="absolute -right-10 top-1/2 hidden h-px w-10 overflow-hidden md:block" aria-hidden="true">
                    <span className="block h-full w-full bg-[linear-gradient(90deg,transparent,var(--accent-3),transparent)] bg-[length:200%_100%] animate-shimmer" />
                  </span>
                  {/* mobile connector */}
                  <span className="mx-auto block h-4 w-px bg-[linear-gradient(to_bottom,var(--accent-3),transparent)] md:hidden" aria-hidden="true" />
                </>
              )}
            </StaggerItem>
          ))}
        </div>
      </Stagger>
    </div>
  );
}
