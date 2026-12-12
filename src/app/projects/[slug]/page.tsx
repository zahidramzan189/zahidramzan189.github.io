import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ExternalLink, Lightbulb, Target, Users, Wrench, Sparkles, HelpCircle } from "lucide-react";
import { getAdjacentProjects, getProject, getRelatedProjects, projects } from "@/data/projects";
import { showPlaceholders, site } from "@/config/site";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Gallery } from "@/components/projects/Gallery";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectVisual } from "@/components/showcase/ProjectVisual";
import { Scramble } from "@/components/fx/Scramble";
import { Magnetic } from "@/components/fx/Magnetic";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Badge, PlaceholderTag } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/BrandIcons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  const title = `${p.name} — ${p.subtitle}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title, description: p.summary, url: `/projects/${p.slug}`, type: "article" },
    twitter: { card: "summary_large_image", title, description: p.summary },
  };
}

function Block({ id, title, icon: Icon, children }: { id: string; title: string; icon: typeof Target; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28">
      <Reveal>
        <h2 id={`${id}-h`} className="mb-6 flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em]">
          <span className="grid size-9 place-items-center rounded-xl border border-line bg-surface-strong text-accent">
            <Icon className="size-4" />
          </span>
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

/** Shell renders instantly on navigation; the project content streams in (prerendered for all 10 slugs). */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      {params.then(({ slug }) => (
        <ProjectContent slug={slug} />
      ))}
    </Suspense>
  );
}

function ProjectSkeleton() {
  return (
    <div className="container-page pb-24 pt-32 sm:pt-40" aria-busy="true" aria-label="Loading project">
      <div className="h-3 w-40 rounded bg-surface-strong" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="h-5 w-32 rounded-full bg-surface-strong" />
          <div className="h-14 w-3/4 rounded-xl bg-surface-strong" />
          <div className="h-6 w-1/2 rounded bg-surface-strong" />
          <div className="h-24 w-full rounded-xl bg-surface" />
        </div>
        <div className="card aspect-[16/10] animate-pulse" />
      </div>
    </div>
  );
}

function ProjectContent({ slug }: { slug: string }) {
  const p = getProject(slug);
  if (!p) notFound();

  const { prev, next } = getAdjacentProjects(p.slug);
  const related = getRelatedProjects(p.slug);
  const { live, github, docs } = p.links ?? {};
  const ex = p.explanation ?? {};
  const explanation = [
    { q: "What is it?", a: ex.what, Icon: BookOpen },
    { q: "Why was it built?", a: ex.why, Icon: Lightbulb },
    { q: "What problem does it solve?", a: ex.problem, Icon: Target },
    { q: "Who can use it?", a: ex.audience, Icon: Users },
    { q: "What makes it useful?", a: ex.value, Icon: Sparkles },
  ].filter((e) => e.a);

  const show = {
    explanation: explanation.length > 0,
    features: (p.features?.length ?? 0) > 0,
    stack: (p.stack?.length ?? 0) > 0,
    architecture: (p.architecture?.length ?? 0) > 0,
    gallery: (p.screenshots?.length ?? 0) > 0,
    challenges: (p.challenges?.length ?? 0) > 0,
    results: (p.results?.length ?? 0) > 0,
    roadmap: (p.roadmap?.length ?? 0) > 0,
  };
  const toc = [
    show.explanation && { id: "overview", label: "Overview" },
    show.features && { id: "features", label: "Key features" },
    show.stack && { id: "stack", label: "Tech stack" },
    show.architecture && { id: "architecture", label: "Architecture" },
    show.gallery && { id: "screenshots", label: "Screenshots" },
    show.challenges && { id: "challenges", label: "Challenges" },
    show.results && { id: "results", label: "Results" },
    show.roadmap && { id: "roadmap", label: "Build roadmap" },
  ].filter(Boolean) as { id: string; label: string }[];

  const missing = showPlaceholders
    ? ([] as const).filter(() => false)
    : [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    headline: p.subtitle,
    description: p.summary,
    author: { "@type": "Person", name: site.name },
    url: `${site.url}/projects/${p.slug}`,
    ...(p.stack ? { keywords: p.stack.join(", ") } : {}),
  };

  return (
    <article className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Header */}
      <header className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" aria-hidden="true" />
        <div className="absolute left-1/2 top-0 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full blur-3xl" style={{ background: `radial-gradient(closest-side, hsl(${p.hue} 85% 55% / 0.22), transparent)` }} aria-hidden="true" />
        <div className="container-page">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-xs text-subtle">
              <Link href="/" className="hover:text-fg">Home</Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-fg">Projects</Link>
              <span>/</span>
              <span className="text-fg" aria-current="page"><Scramble text={p.name} /></span>
            </nav>
          </Reveal>
          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <Reveal delay={0.05}>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{p.category}</Badge>
                  {p.status && <Badge tone={p.status === "Live" ? "live" : "default"}>{p.status}</Badge>}
                  {p.draft && showPlaceholders && <Badge tone="warn">draft · details pending</Badge>}
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-5 text-balance text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">{p.name}</h1>
                <p className="mt-3 text-xl text-muted sm:text-2xl">{p.subtitle}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{p.overview}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
                  {live && (
                    <Magnetic>
                      <LinkButton href={live} data-cursor="Visit">
                        <ExternalLink className="size-4" /> Open the live app
                      </LinkButton>
                    </Magnetic>
                  )}
                  {github && (
                    <LinkButton href={github} variant="secondary">
                      <GithubIcon className="size-4" /> GitHub repository
                    </LinkButton>
                  )}
                  {docs && (
                    <LinkButton href={docs} variant="secondary">
                      <BookOpen className="size-4" /> Documentation
                    </LinkButton>
                  )}
                  <LinkButton href="/projects" variant="ghost">
                    <ArrowLeft className="size-4" /> All projects
                  </LinkButton>
                </div>
                {showPlaceholders && !live && !github && (
                  <p className="mt-3 text-sm text-amber-500">Dev note: add links.live / links.github for this project in src/data/projects.ts — the buttons appear automatically.</p>
                )}
              </Reveal>
            </div>
            <Reveal delay={0.15} y={30}>
              <ProjectVisual project={p} priority />
            </Reveal>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="container-page grid gap-12 pb-24 lg:grid-cols-[13rem_1fr] lg:gap-16">
        {toc.length > 1 && (
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-subtle">On this page</p>
              <ul className="space-y-1 border-l border-line">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}

        <div className={`min-w-0 space-y-20 ${toc.length > 1 ? "" : "lg:col-span-2"}`}>
          {missing.length > 0 && (
            <div className="card placeholder-outline p-6">
              <PlaceholderTag />
              <p className="mt-3 text-sm text-muted">
                Visible in development only. Sections appear on this page as soon as you add their data in <code className="font-mono text-fg">src/data/projects.ts</code> → <span className="font-mono text-fg">{missing.join(", ")}</span>.
              </p>
            </div>
          )}

          {show.roadmap && (
            <Block id="roadmap" title="Build roadmap" icon={Target}>
              <Reveal className="card p-7">
                <p className="flex items-center gap-2 text-sm text-amber-400">
                  <span className="size-2 animate-pulse rounded-full bg-amber-400" /> Actively being built — this page updates as milestones ship.
                </p>
                <ol className="relative mt-6 space-y-5 border-l border-line pl-7">
                  {p.roadmap!.map((r, i) => (
                    <li key={r.step} className="relative">
                      <span className="absolute -left-[calc(1.75rem+0.75rem+1px)] grid size-6 place-items-center rounded-full border border-line-strong bg-bg font-mono text-[0.6rem] text-muted">{i + 1}</span>
                      <p className="text-fg/90">{r.step}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-subtle">The animation at the top of this page is a concept preview of the target experience, not a recording of the finished system.</p>
              </Reveal>
            </Block>
          )}

          {!show.explanation && !show.features && (
            <Reveal className="card flex items-start gap-4 p-7">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-strong text-accent">
                <HelpCircle className="size-5" />
              </span>
              <div>
                <p className="font-semibold">Full case study coming soon</p>
                <p className="mt-1 text-muted">A detailed write-up of this project — features, stack, architecture and results — is being prepared. Meanwhile, feel free to ask me about it.</p>
                <Link href="/#contact" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline hover:underline-offset-4">
                  Get in touch <ArrowRight className="size-4" />
                </Link>
              </div>
            </Reveal>
          )}

          {show.explanation && (
            <Block id="overview" title="Project overview" icon={BookOpen}>
              <Stagger className="grid gap-4 sm:grid-cols-2">
                {explanation.map(({ q, a, Icon }) => (
                  <StaggerItem key={q} className="card p-6">
                    <p className="flex items-center gap-2 text-sm font-medium text-accent-3">
                      <Icon className="size-4" /> {q}
                    </p>
                    <p className="mt-3 leading-relaxed text-muted">{a}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </Block>
          )}

          {show.features && (
            <Block id="features" title="Key features" icon={Sparkles}>
              <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.06}>
                {p.features!.map((f, i) => (
                  <StaggerItem key={f.title} className="card group p-6 transition-transform duration-500 hover:-translate-y-1">
                    <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-semibold tracking-tight">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.description}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </Block>
          )}

          {show.stack && (
            <Block id="stack" title="Technology stack" icon={Wrench}>
              <Reveal>
                <ul className="flex flex-wrap gap-2">
                  {p.stack!.map((t) => (
                    <li key={t} className="rounded-xl border border-line bg-surface px-3.5 py-2 font-mono text-sm text-fg/90 transition-colors hover:border-line-strong">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Block>
          )}

          {show.architecture && (
            <Block id="architecture" title="System architecture" icon={Target}>
              <ArchitectureDiagram layers={p.architecture!} />
            </Block>
          )}

          {show.gallery && (
            <Block id="screenshots" title="Screenshots" icon={Sparkles}>
              <Gallery shots={p.screenshots!} projectName={p.name} />
            </Block>
          )}

          {show.challenges && (
            <Block id="challenges" title="Challenges & solutions" icon={Lightbulb}>
              <div className="space-y-4">
                {p.challenges!.map((c, i) => (
                  <Reveal key={i} delay={i * 0.05} className="card grid gap-4 p-6 md:grid-cols-2 md:gap-8">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-rose-400">Challenge</p>
                      <p className="mt-2 leading-relaxed text-fg/90">{c.challenge}</p>
                    </div>
                    <div className="border-t border-line pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Solution</p>
                      <p className="mt-2 leading-relaxed text-muted">{c.solution}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Block>
          )}

          {show.results && (
            <Block id="results" title="Results" icon={CheckCircle2}>
              <Stagger className="grid gap-4 sm:grid-cols-3">
                {p.results!.map((r) => (
                  <StaggerItem key={r.label} className="card p-6">
                    <p className="text-3xl font-semibold tracking-tight text-gradient">{r.value}</p>
                    <p className="mt-2 font-medium">{r.label}</p>
                    {r.note && <p className="mt-1 text-sm text-muted">{r.note}</p>}
                  </StaggerItem>
                ))}
              </Stagger>
            </Block>
          )}
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="More projects" className="border-t border-line">
        <div className="container-page grid gap-4 py-12 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} className="card group flex items-center gap-4 p-6 transition-all hover:-translate-y-0.5 hover:border-line-strong">
            <ArrowLeft className="size-5 text-subtle transition-transform group-hover:-translate-x-1 group-hover:text-fg" />
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.18em] text-subtle">Previous</span>
              <span className="block font-semibold">{prev.name}</span>
            </span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="card group flex items-center justify-end gap-4 p-6 text-right transition-all hover:-translate-y-0.5 hover:border-line-strong">
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.18em] text-subtle">Next</span>
              <span className="block font-semibold">{next.name}</span>
            </span>
            <ArrowRight className="size-5 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
          </Link>
        </div>
      </nav>

      {/* Related */}
      <section aria-labelledby="related-h" className="pb-24">
        <div className="container-page">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="related-h" className="text-2xl font-semibold tracking-[-0.02em]">Related projects</h2>
            <Link href="/projects" className="text-sm text-muted hover:text-fg">View all →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} index={projects.indexOf(r)} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
