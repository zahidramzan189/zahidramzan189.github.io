import { cacheLife } from "next/cache";

export type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

export type GithubProfile = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
};

export type GithubResult =
  | { ok: true; profile: GithubProfile; repos: Repo[]; languages: { name: string; count: number }[] }
  | { ok: false; reason: string };

const API = process.env.GITHUB_API_BASE || "https://api.github.com";

/**
 * Fetches public profile + repositories. Cached for hours (Cache Components),
 * so visitors never hit GitHub's rate limit directly. Set GITHUB_TOKEN on the
 * server for a higher rate limit — it is never sent to the browser.
 */
export async function getGithubData(username: string): Promise<GithubResult> {
  "use cache";
  cacheLife("hours");

  if (!username) return { ok: false, reason: "No GitHub username configured." };

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const signal = AbortSignal.timeout(8000);
    const [pRes, rRes] = await Promise.all([
      fetch(`${API}/users/${encodeURIComponent(username)}`, { headers, signal }),
      fetch(`${API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`, { headers, signal }),
    ]);
    if (!pRes.ok || !rRes.ok) {
      return { ok: false, reason: `GitHub responded with ${pRes.ok ? rRes.status : pRes.status}.` };
    }
    const profile = (await pRes.json()) as GithubProfile;
    const all = (await rRes.json()) as Repo[];
    const repos = all
      .filter((r) => !r.fork && !r.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.updated_at) - +new Date(a.updated_at));

    const counts = new Map<string, number>();
    for (const r of repos) if (r.language) counts.set(r.language, (counts.get(r.language) || 0) + 1);
    const languages = [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);

    return { ok: true, profile, repos: repos.slice(0, 6), languages };
  } catch (e) {
    return { ok: false, reason: e instanceof Error ? e.message : "Network error." };
  }
}
