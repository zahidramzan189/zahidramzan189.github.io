/**
 * ENGINEERING JOURNEY — learning milestones, projects, achievements,
 * internships and certifications. Never add anything that didn't happen.
 */

export type JourneyEntry = {
  date: string;
  title: string;
  kind: "milestone" | "project" | "achievement" | "experience" | "certification";
  description: string;
  href?: string;
  placeholder?: boolean;
};

export const journey: JourneyEntry[] = [
  {
    date: "Now",
    title: "Building an AI agent that controls a PC",
    kind: "project",
    description: "A computer-use agent that reads the screen and drives mouse and keyboard to finish multi-step desktop tasks. In active development.",
    href: "/projects/ai-pc-agent",
  },
  {
    date: "Now",
    title: "Building a traffic detection system",
    kind: "project",
    description: "Real-time vehicle detection, tracking and counting from road video. In active development.",
    href: "/projects/traffic-detection",
  },
  {
    date: "2026",
    title: "Shipped the Enterprise Credit Risk Engine",
    kind: "project",
    description: "An XGBoost default-risk model (0.934 accuracy, 0.95 ROC-AUC) served behind an API with a live underwriting dashboard.",
    href: "/projects/credit-risk-engine",
  },
  {
    date: "2026",
    title: "Launched ShelfScanner",
    kind: "project",
    description: "Computer-vision book recognition: cover keypoint matching plus OCR, with a personal library, reading tracker and recommendations.",
    href: "/projects/shelfscanner",
  },
  {
    date: "Nov 2026",
    title: "Deployed MediNet to production",
    kind: "project",
    description:
      "Took MediNet from localhost to a live deployment: PostgreSQL on Neon, the FastAPI back end and Next.js front end on Render, with transactional email over the Brevo HTTP API.",
    href: "/projects/medinet",
  },
];
