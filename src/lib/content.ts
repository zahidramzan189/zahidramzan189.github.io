import { site, githubUsername, showPlaceholders } from "@/config/site";
import { education } from "@/data/education";
import { about } from "@/data/profile";
import { projects } from "@/data/projects";
import { getCvInfo } from "@/lib/cv";
import type { NavItem } from "@/components/layout/Navbar";

export function getNavItems(): NavItem[] {
  const items: (NavItem | false)[] = [
    { id: "projects", label: "Work" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "resume", label: "Résumé" },
    (Boolean(githubUsername) || showPlaceholders) && { id: "github", label: "GitHub" },
    { id: "contact", label: "Contact" },
  ];
  return items.filter(Boolean) as NavItem[];
}

export const sectionVisibility = {
  github: () => Boolean(githubUsername) || showPlaceholders,
};

/** What still needs real content — shown only in development. */
export async function getSetupChecklist() {
  const list: { label: string; where: string }[] = [];
  if (!site.links.github) list.push({ label: "GitHub profile URL", where: "src/config/site.ts → links.github" });
  if (!site.links.linkedin) list.push({ label: "LinkedIn profile URL", where: "src/config/site.ts → links.linkedin" });
  if (!site.links.email) list.push({ label: "Public contact email", where: "src/config/site.ts → links.email" });
  if (!(await getCvInfo()).available) list.push({ label: "Upload your CV (PDF)", where: "/admin/cv in dev, or public/resume/cv.pdf" });
  if (!process.env.CONTACT_TO_EMAIL) list.push({ label: "Contact form delivery", where: ".env.local → CONTACT_TO_EMAIL + provider key" });
  if (education.some((e) => e.placeholder)) list.push({ label: "Education details", where: "src/data/education.ts" });
  const ph = about.blocks.filter((b) => b.placeholder).length;
  if (ph) list.push({ label: `${ph} About Me blocks`, where: "src/data/profile.ts" });
  const drafts = projects.filter((p) => p.draft);
  if (drafts.length) list.push({ label: `${drafts.length} draft projects (details, stack, screenshots, links)`, where: "src/data/projects.ts" });
  const noLinks = projects.filter((p) => !p.draft && !p.links?.live && !p.links?.github);
  for (const p of noLinks) list.push({ label: `${p.name}: live / GitHub links`, where: "src/data/projects.ts" });
  return list;
}
