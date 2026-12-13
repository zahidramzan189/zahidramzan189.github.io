import { ArrowUpRight, GitFork, Star, BookMarked, Rocket, ExternalLink } from "lucide-react";
import { githubUsername, site } from "@/config/site";
import { projects } from "@/data/projects";
import { getGithubData } from "@/lib/github";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem, Reveal } from "@/components/animations/Reveal";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/Badge";

const langColors: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Shell: "#89e051",
};

export async function GithubSection({ index }: { index?: string }) {
  if (!githubUsername) {
    // Only reached in development (the page hides this section in production when no username is set).
    return (
      <Section id="github" index={index} eyebrow="GitHub" title="Open source & repositories">
        <div className="card placeholder-outline flex flex-col items-start gap-3 p-8">
          <PlaceholderTag />
          <p className="text-muted">
            Add your GitHub URL in <code className="font-mono text-fg">src/config/site.ts</code> (links.github). Your profile and top public repositories will then load here automatically, cached for an hour.
          </p>
        </div>
      </Section>
    );
  }

  const data = await getGithubData(githubUsername);

  // Show real project repositories only — no profile/portfolio repos, and never "No description provided".
  const hidden = new Set([githubUsername.toLowerCase(), `${githubUsername.toLowerCase()}.github.io`, "portfolio"]);
  const projectFor = (name: string) => projects.find((p) => p.links?.github?.toLowerCase().endsWith(`/${name.toLowerCase()}`));
  const repos = data.ok
    ? data.repos
        .filter((r) => !hidden.has(r.name.toLowerCase()))
        .map((r) => {
          const p = projectFor(r.name);
          return { ...r, title: p?.name ?? r.name, description: r.description || p?.summary || null, live: p?.links?.live || r.homepage || "" };
        })
        .filter((r) => r.description)
    : [];
  const live = projects.filter((p) => p.status === "Live").length;

  return (
    <Section
      id="github"
      index={index}
      eyebrow="GitHub"
      title={<>Code you can <span className="text-gradient">inspect.</span></>}
      description="Source code for the deployed projects, pulled from the GitHub API."
    >
      {data.ok ? (
        <div className="grid gap-6 lg:grid-cols-[0.8fr_2.2fr]">
          <Reveal className="card flex min-w-0 flex-col gap-6 p-7">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote avatar, tiny, no optimisation needed */}
              <img src={data.profile.avatar_url} alt="" width={56} height={56} className="size-14 rounded-full border border-line" loading="lazy" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{site.name}</p>
                <p className="truncate font-mono text-sm text-subtle">@{data.profile.login}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted">{site.title} · Python, scikit-learn, XGBoost, FastAPI and Next.js.</p>
            <dl className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-surface p-3">
                <dt className="flex items-center gap-1.5 text-xs text-subtle"><BookMarked className="size-3.5" /> Public repos</dt>
                <dd className="mt-1 text-xl font-semibold">{data.profile.public_repos}</dd>
              </div>
              <div className="rounded-xl border border-line bg-surface p-3">
                <dt className="flex items-center gap-1.5 text-xs text-subtle"><Rocket className="size-3.5" /> Deployed apps</dt>
                <dd className="mt-1 text-xl font-semibold">{live}</dd>
              </div>
            </dl>
            {data.languages.length > 0 && (
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-subtle">Languages</p>
                <ul className="flex flex-wrap gap-2">
                  {data.languages.slice(0, 6).map((l) => (
                    <li key={l.name} className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                      <span className="size-2 rounded-full" style={{ background: langColors[l.name] || "var(--accent)" }} />
                      {l.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <LinkButton href={data.profile.html_url} variant="secondary" className="mt-auto">
              <GithubIcon className="size-4" /> View GitHub profile
            </LinkButton>
          </Reveal>

          <Stagger className="grid min-w-0 content-start gap-4 sm:grid-cols-2">
            {repos.map((r, k) => (
              <StaggerItem key={r.id} className={repos.length % 2 === 1 && k === repos.length - 1 ? "min-w-0 sm:col-span-2" : "min-w-0"}>
                <div className="card group relative flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong">
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-0 rounded-[inherit]" aria-label={`${r.title} on GitHub`} />
                  <div className="pointer-events-none relative flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-fg">{r.title}</p>
                      <p className="truncate font-mono text-xs text-subtle">{githubUsername}/{r.name}</p>
                    </div>
                    <GithubIcon className="size-4 shrink-0 text-subtle transition-colors group-hover:text-fg" />
                  </div>
                  <p className="pointer-events-none relative mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{r.description}</p>
                  <div className="relative mt-4 flex items-center gap-4 font-mono text-xs text-subtle">
                    {r.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full" style={{ background: langColors[r.language] || "var(--accent)" }} />
                        {r.language}
                      </span>
                    )}
                    {r.stargazers_count > 0 && <span className="flex items-center gap-1"><Star className="size-3.5" /> {r.stargazers_count}</span>}
                    {r.forks_count > 0 && <span className="flex items-center gap-1"><GitFork className="size-3.5" /> {r.forks_count}</span>}
                    {r.live && (
                      <a href={r.live} target="_blank" rel="noopener noreferrer" className="relative z-10 ml-auto inline-flex items-center gap-1 text-emerald-400 hover:underline light:text-emerald-700">
                        <ExternalLink className="size-3.5" /> Live app
                      </a>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      ) : (
        <Reveal className="card flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid size-12 place-items-center rounded-xl border border-line bg-surface-strong">
              <GithubIcon className="size-6" />
            </div>
            <div>
              <p className="font-semibold">@{githubUsername}</p>
              <p className="text-sm text-muted">Repositories couldn&apos;t be loaded right now — browse them directly on GitHub.</p>
            </div>
          </div>
          <LinkButton href={site.links.github} variant="secondary">
            Open GitHub <ArrowUpRight className="size-4" />
          </LinkButton>
        </Reveal>
      )}
    </Section>
  );
}
