# Zahid Ramzan — AI/ML Engineer Portfolio

A premium, animated personal portfolio built with **Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide**.

- Home page: Hero (interactive neural-network canvas, animated titles, 3D-tilt portrait) · About · Skills · Education · Projects (filterable) · Résumé · Engineering Journey · GitHub · LinkedIn · Contact
- `/projects` index + **10 project pages** at `/projects/<slug>` sharing one reusable layout (overview, features, stack, architecture diagram, screenshot gallery with lightbox, challenges, results, links, prev/next, related)
- Working contact form (server-side email via Resend or Brevo, validation, honeypot, timing check, rate limit, origin check)
- CV download / open-in-new-tab / inline preview, plus a CV replacement workflow
- GitHub repositories pulled from the GitHub API with caching and graceful fallback
- Light/dark theme, page transitions, scroll reveals, reduced-motion support
- SEO: metadata per page, Open Graph/Twitter cards, JSON-LD, `sitemap.xml`, `robots.txt`, web manifest

**Honesty by design:** anything marked `placeholder: true` or `draft: true` in `src/data` is shown (dashed, labelled) only in development and hidden in production. Empty links are hidden — there are no dead buttons. A "Setup checklist" pill (bottom-right, dev only) lists everything still to fill in.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server (shows placeholders + setup checklist) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types + `tsc --noEmit` |
| `npm run check` | Lint + typecheck + build |
| `npm run cv:set -- ./my-cv.pdf` | Replace the published CV |

Requires Node.js 20.9+ (tested on Node 22).

## Where to edit content

| What | File |
| --- | --- |
| Name, titles, headline, **GitHub / LinkedIn / email links**, location | `src/config/site.ts` |
| About me text, interests | `src/data/profile.ts` |
| Skills (no percentages; link skills to projects as evidence) | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Journey: milestones, certifications, experience | `src/data/journey.ts` |
| **Projects (all 10)** | `src/data/projects.ts` |
| "Open to" list in Contact | `src/components/sections/Contact.tsx` |

### Updating a project

Each project in `src/data/projects.ts` supports: `summary`, `overview`, `explanation` (what / why / problem / audience / value), `features`, `stack`, `architecture` (layers → rendered as a diagram), `screenshots`, `challenges`, `results`, `links` (`live`, `github`, `docs`) and `status`.

1. Put screenshots in `public/projects/<slug>/` (PNG/JPG/WebP) and list them:
   ```ts
   screenshots: [
     { src: "/projects/medinet/dashboard.png", alt: "Pharmacy dashboard", caption: "Inventory view" },
   ],
   ```
   The first screenshot becomes the card thumbnail (or set `thumbnail`). Without screenshots, a generated abstract cover is used — never a fake screenshot.
2. Add `links.live` / `links.github` — buttons appear automatically.
3. Add only **verified** `results` (e.g. accuracy on a held-out test set).
4. Remove `draft: true` when the details are confirmed.

Sections with no data are simply not rendered, so a project page is never padded with filler.

## CV (résumé)

The CV lives at `public/resume/cv.pdf` (served as `/resume/cv.pdf`, downloaded as `Zahid-Ramzan-CV.pdf`). Until it exists, the site shows a "Request my CV" state instead of a broken download.

Replace it any of three ways, then commit and redeploy:

- **Uploader (dev only):** run `npm run dev`, open `http://localhost:3000/admin/cv`, drag in the PDF. The endpoint is disabled (404) in production.
- **CLI:** `npm run cv:set -- ./path/to/cv.pdf` (validates it's a real PDF < 10 MB).
- **Manually:** copy your PDF to `public/resume/cv.pdf`.

## Environment variables

Copy `.env.example` → `.env.local` locally, and add the same keys in your host's dashboard. Only `NEXT_PUBLIC_*` values reach the browser.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical URL for SEO, sitemap, OG |
| `CONTACT_TO_EMAIL` | For contact form | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender at your provider |
| `RESEND_API_KEY` **or** `BREVO_API_KEY` | For contact form | Email API key (server-only) |
| `GITHUB_TOKEN` | Optional | Higher GitHub API rate limit |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | Optional | `true` to preview placeholders in a prod build |

Without email settings, the form still validates but replies with a friendly "not connected yet" message (HTTP 503) instead of pretending to send.

## Deployment (Vercel)

1. Push this folder to a GitHub repository.
2. Import it at vercel.com → *New Project* (framework auto-detected).
3. Add the environment variables above.
4. Deploy. Update `NEXT_PUBLIC_SITE_URL` to your final domain and redeploy.

Other Node hosts (Render, Railway, a VPS): `npm ci && npm run build && npm start`.

## Portrait images

`public/images/portrait/` holds three versions made from the original photo: `portrait-hero` (4:5, hero), `portrait-profile` (square, LinkedIn card / JSON-LD), `portrait-wide` (16:10, About). `public/images/og.jpg` is the social sharing image. The face and clothing pixels are unedited; only the backdrop was rebuilt, with a subtle blue rim light and a light colour grade. To regenerate from a new photo, see `scripts/portrait/README.md`.

## Project structure

```
src/
  app/                 routes: /, /projects, /projects/[slug], /admin/cv (dev), api/contact, api/cv (dev)
  components/
    layout/            Navbar, Footer, ThemeToggle, PageLoader, DevChecklist
    sections/          Hero, About, Skills, Education, Projects, Resume, Journey, GitHub, LinkedIn, Contact
    projects/          ProjectCard, ProjectCover, ProjectsGrid, Gallery, ArchitectureDiagram
    hero/              NeuralCanvas, RoleTicker, PortraitCard
    animations/        Reveal, Stagger, TextReveal, TimelineLine
    ui/                Button, Badge, Section, SpotlightCard, BrandIcons
  config/site.ts       identity + links
  data/                profile, skills, education, journey, projects
  lib/                 cv, github, contact validation, helpers
public/
  images/portrait/     portrait variants
  projects/<slug>/     project screenshots
  resume/cv.pdf        your CV
scripts/               set-cv.mjs, portrait/
```

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus rings, labelled controls, `aria-live` form status.
- `prefers-reduced-motion`: loader skipped, canvas renders one still frame, Motion transforms disabled, CSS animations neutralised.
- The neural canvas pauses off-screen and in background tabs and caps DPR at 2.
- Pages are prerendered (Cache Components); GitHub data is cached for an hour; images are served as AVIF/WebP by `next/image`.
