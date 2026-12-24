# Zahid Ramzan, AI services website

Next.js (App Router), TypeScript, Tailwind CSS, React Hook Form and Zod. Exported as static HTML to GitHub Pages.

## Run it

    npm install
    npm run dev

Open http://localhost:3000. Run `npm run check` before you push.

## Change the content

| What | File |
| --- | --- |
| Name, email, WhatsApp, LinkedIn | `src/config/site.ts` |
| Services, steps, questions | `src/data/content.ts` |
| Sample chats in the hero | `src/data/demo.ts` |
| Headline, about text, page order | `src/app/page.tsx` |
| Colours | top of `src/app/globals.css` |

## Publish

Push to `main`. `.github/workflows/pages.yml` builds the site and deploys it.
