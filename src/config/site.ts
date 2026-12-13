/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the one file to edit for links and identity.
 * ─────────────────────────────────────────────────────────────
 *
 * Leave a link as "" until you have the real URL. Empty links are
 * hidden on the live site (no broken buttons) and listed in the
 * "Setup checklist" panel that only appears while running `npm run dev`.
 */

export const site = {
  name: "Zahid Ramzan",
  shortName: "Zahid",
  initials: "ZR",
  title: "Machine Learning & AI Engineer",
  /** Focus areas that rotate next to the title in the hero. */
  roles: [
    "Computer Vision",
    "NLP",
    "Full-Stack AI",
    "AI Agents",
  ],
  headline: "I take machine-learning models from the notebook to deployed products.",
  intro:
    "I build the data pipeline, the model, the API and the interface — so the AI actually ships.",
  /** Short status line for the hero badge. */
  availability: "Open to remote ML / AI roles & internships",
  description:
    "Zahid Ramzan — Machine Learning & AI Engineer. Live projects: MediNet, ShelfScanner and the Enterprise Credit Risk Engine.",

  /** Public URL of the deployed site, e.g. https://zahidramzan.dev (set NEXT_PUBLIC_SITE_URL in production). */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  links: {
    /** e.g. "https://github.com/your-username" */
    github: "https://github.com/zahidramzan189",
    /** e.g. "https://www.linkedin.com/in/your-handle" */
    linkedin: "https://www.linkedin.com/in/zahid-ramzan-516513411/",
    /** Public Fiverr profile */
    fiverr: "https://www.fiverr.com/zzahid786",
    /** Public contact email shown on the site, e.g. "you@example.com" */
    email: "zahid.ramzan.engineer@gmail.com",
    /** Display form of the phone number */
    phone: "+92 324 6346149",
    /** WhatsApp chat link (international format, no + or spaces) */
    whatsapp: "https://wa.me/923246346149",
  },

  /** Optional: location line shown in About / Contact, e.g. "Lahore, Pakistan". */
  location: "Bahawalpur, Pakistan",

  /** Short line for the LinkedIn section. */
  linkedinIntro:
    "I share what I build and learn across machine learning, NLP and software engineering. Connect with me on LinkedIn to follow my work or start a conversation about a role or collaboration.",
};

/** GitHub username derived from links.github ("" if not set). */
export const githubUsername = (() => {
  const m = site.links.github.match(/github\.com\/([^/?#]+)/i);
  return m ? m[1] : "";
})();

/**
 * Placeholder content (anything marked `placeholder: true` in src/data)
 * is shown with a dashed "placeholder" style in development so you can
 * see what to fill in, and hidden in production so visitors never see
 * unfinished or made-up information.
 *
 * Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=true to preview them in a production build.
 */
export const showPlaceholders =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";
