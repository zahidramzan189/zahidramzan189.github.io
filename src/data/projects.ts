/**
 * PROJECTS — each one gets its own page. Each one gets its own page at /projects/<slug>.
 *
 * How to fill a project in:
 *  1. Replace text, add `stack`, `features`, `challenges`, `results`.
 *  2. Put screenshots in /public/projects/<slug>/ and list them in `screenshots`
 *     (the first one is also used as the card thumbnail unless `thumbnail` is set).
 *  3. Add `links.live` / `links.github` / `links.docs` — empty links are hidden.
 *  4. Delete `draft: true` once the details are verified.
 *
 * Screenshots in /public/projects/<slug>/ are real captures of the live apps.
 */

export type ProjectStatus = "Live" | "Completed" | "In development" | "Planned";

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  /** Leave out until confirmed. */
  status?: ProjectStatus;
  /** One or two sentences for the card. */
  summary: string;
  /** Short overview paragraph for the project page header. */
  overview: string;
  explanation?: {
    what?: string;
    why?: string;
    problem?: string;
    audience?: string;
    value?: string;
  };
  features?: { title: string; description: string }[];
  stack?: string[];
  architecture?: { title: string; items: string[] }[];
  screenshots?: { src: string; alt: string; caption?: string; width?: number; height?: number }[];
  thumbnail?: string;
  challenges?: { challenge: string; solution: string }[];
  results?: { label: string; value: string; note?: string }[];
  links?: { live?: string; github?: string; docs?: string };
  /** Hue (0-360) for the generated cover art used when there is no screenshot. */
  hue: number;
  /** Lucide-style icon key for the cover art. */
  icon: "pill" | "book" | "briefcase" | "message" | "graduation" | "home" | "heart" | "video" | "cart" | "sparkles" | "car" | "bot" | "chart";
  /** Short punchy line used on the big showcase card. */
  tagline?: string;
  /** Headline numbers shown on the showcase card. */
  highlights?: { value: string; label: string }[];
  /** 0-100 build progress for in-development projects. */
  progress?: number;
  /** What is planned / being built now (in-development projects). */
  roadmap?: { step: string; done?: boolean }[];
  /** True until the details are verified. Draft pages show only verified fields. */
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: "medinet",
    name: "MediNet",
    subtitle: "Medicine Availability Network",
    category: "Full-Stack AI",
    status: "Live",
    tagline: "Every pharmacy shelf, one search away.",
    summary:
      "A live medicine-availability network: patients see which nearby verified pharmacy has a medicine in stock, at what price and how far away, then reserve it in one tap.",
    overview:
      "MediNet is a production medicine-availability platform. Patients search a medicine and instantly see which licence-verified pharmacies near them have it on the shelf — with live price, distance on a map and a one-tap reservation. Pharmacies manage inventory, delivery riders get their own workflow, analysts get demand forecasts, and admins verify every pharmacy before its stock goes public. It runs on a FastAPI + Next.js stack with four machine-learning models inside.",
    highlights: [
      { value: "5", label: "role dashboards" },
      { value: "87", label: "app routes" },
      { value: "4", label: "ML models in prod" },
    ],
    explanation: {
      what: "A medicine availability network with customer and pharmacy registration, live stock search on a map, reservations, deliveries and role-based dashboards for five kinds of users.",
      problem:
        "Finding which pharmacy actually has a specific medicine in stock usually means calling or visiting several of them. MediNet puts current, verified pharmacy stock in one searchable place.",
      audience:
        "Patients looking for a medicine, pharmacists managing stock, delivery riders, platform admins and analysts.",
      value:
        "One search replaces many phone calls; pharmacies get a channel to customers and demand signals; admin verification keeps every listing honest.",
    },
    features: [
      { title: "Medicine search on a map", description: "TF-IDF powered search across pharmacy stock, sorted by distance, with Leaflet maps, a pin picker and high-accuracy GPS." },
      { title: "Price comparison", description: "Compare the price of one medicine across every verified pharmacy around you." },
      { title: "Reservations & deliveries", description: "Customers reserve stock; reservations expire automatically and delivery riders get their own workflow." },
      { title: "Five role-based dashboards", description: "Customer, pharmacist, admin, delivery and analyst areas — 87 routes in the web app." },
      { title: "AI assistant", description: "“Ask MediNet” live-data assistant built on a logistic-regression intent model, with Roman-Urdu support." },
      { title: "Demand forecasting & anomalies", description: "HistGradientBoosting demand forecasts and IsolationForest anomaly detection for analysts and admins." },
      { title: "Installable app", description: "PWA install straight from the browser, a Ctrl+K command palette and an animated 3D network globe." },
      { title: "Secure authentication", description: "JWT access token in memory with an httpOnly refresh cookie, CSRF origin checks and email verification." },
    ],
    stack: [
      "Python", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL", "Redis", "Celery", "scikit-learn",
      "Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod", "Leaflet",
      "Docker", "Neon", "Render", "Brevo",
    ],
    architecture: [
      { title: "Clients", items: ["Next.js web app (PWA)", "Customer · Pharmacy · Admin", "Delivery · Analyst"] },
      { title: "API", items: ["FastAPI /api/v1", "Auth (JWT + refresh cookie)", "Search · Inventory · Reservations", "AI assistant · Analytics"] },
      { title: "Intelligence", items: ["TF-IDF search", "Demand forecast", "Anomaly detection", "Intent classifier"] },
      { title: "Data & jobs", items: ["PostgreSQL (Neon)", "Redis (optional)", "Celery workers", "Brevo email API"] },
    ],
    screenshots: [
      { src: "/projects/medinet/landing.webp", alt: "MediNet landing page with the 3D pharmacy network globe", caption: "Landing — live network of licence-verified pharmacies", width: 1264, height: 665 },
      { src: "/projects/medinet/sign-in.webp", alt: "MediNet sign-in screen", caption: "Sign in", width: 1264, height: 665 },
      { src: "/projects/medinet/dashboard.webp", alt: "MediNet customer dashboard with search, stats and nearby pharmacy map", caption: "Customer dashboard", width: 1264, height: 665 },
      { src: "/projects/medinet/nearby.webp", alt: "Nearby pharmacies page with map and verified pharmacy card", caption: "Nearby verified pharmacies on the map", width: 1264, height: 665 },
      { src: "/projects/medinet/features.webp", alt: "MediNet smart search showing stock and price sorted by distance", caption: "Smart search — live stock and price by distance", width: 1264, height: 665 },
      { src: "/projects/medinet/price-compare.webp", alt: "Medicine price comparison page", caption: "Price comparison across pharmacies", width: 1264, height: 665 },
    ],
    challenges: [
      {
        challenge: "The free hosting tier blocks outbound SMTP, so verification emails could not be sent.",
        solution: "Moved email delivery to the Brevo HTTP API, keeping SMTP as a configurable option, with a check-email page and resend flow.",
      },
      {
        challenge: "Redis isn't available on the free deployment, but rate limiting depended on it.",
        solution: "Made Redis optional with an in-memory rate-limit fallback selected by configuration.",
      },
      {
        challenge: "Keeping sessions stable while short-lived access tokens refresh, including with several tabs open.",
        solution: "Added a 30-second refresh-token grace window and cross-tab session sync.",
      },
      {
        challenge: "Demo pharmacies and sample stock would mislead real users after launch.",
        solution: "Hid sample data behind a SHOW_SAMPLE_DATA flag, purged it from the database and required admin document verification before any pharmacy's stock is shown.",
      },
    ],
    results: [
      { label: "Live in production", value: "Live", note: "Neon PostgreSQL + Render" },
      { label: "Role dashboards", value: "5", note: "Customer, pharmacy, admin, delivery, analyst" },
      { label: "ML models in the product", value: "4", note: "Search, forecast, anomalies, assistant" },
    ],
    links: { live: "https://medinet-1-dy96.onrender.com/" },
    hue: 158,
    icon: "pill",
  },
  {
    slug: "shelfscanner",
    name: "ShelfScanner",
    subtitle: "AI Book Recognition & Discovery",
    category: "Computer Vision",
    status: "Live",
    tagline: "Point your camera at a book. Know what it is.",
    summary:
      "Photograph a book cover and ShelfScanner identifies it with computer vision and OCR, shows how confident the match is, and builds your personal library and reading life around it.",
    overview:
      "ShelfScanner turns a phone camera into a book expert. It reads the cover with OCR, matches visual keypoints against a catalog of cover images, and tells you what it found and how sure it is — instead of guessing silently. Every scan can go into your library, a reading tracker, collections and favorites, and recommendations explain why they were suggested.",
    highlights: [
      { value: "CV + OCR", label: "dual recognition" },
      { value: "Explained", label: "confidence & picks" },
      { value: "10+", label: "app sections" },
    ],
    explanation: {
      what: "A web app that recognises a book from a photo of its cover and turns each scan into a personal library, reading tracker and discovery feed.",
      problem:
        "Typing titles into search boxes is slow, and most recognition tools return a single answer with no idea of how reliable it is.",
      audience: "Readers, students, book collectors and anyone browsing a shelf in a shop or library.",
      value:
        "Transparent recognition — you see the match, the confidence and why — plus a library that grows every time you scan.",
    },
    features: [
      { title: "Cover recognition", description: "Keypoint matching lines the photo up against catalog covers to identify the exact book." },
      { title: "OCR title & author reading", description: "Text read straight off the cover backs up the visual match — and helps with books not yet in the catalog." },
      { title: "Confidence you can see", description: "Every result shows what was matched, how confident the match is, and why." },
      { title: "Library & collections", description: "Save scans to your library, organise them into collections and favorites." },
      { title: "Reading tracker", description: "Mark books as reading or finished and log your progress page by page." },
      { title: "Explainable recommendations", description: "Suggestions come with the reason they were picked, plus a browsable catalog by genre." },
      { title: "Scan history & notifications", description: "Every scan is kept, and in-app notifications keep you up to date." },
      { title: "Accounts with email verification", description: "Sign-up with verified email delivered through the Brevo API." },
    ],
    stack: ["Computer vision", "Keypoint matching", "OCR", "Recommendation engine", "PostgreSQL (Neon)", "Render", "Brevo"],
    architecture: [
      { title: "Capture", items: ["Camera / photo upload", "Cover framing guide"] },
      { title: "Recognition", items: ["Keypoint matching", "OCR title + author", "Confidence scoring"] },
      { title: "Product", items: ["Library · Collections", "Reading tracker", "Recommendations"] },
      { title: "Platform", items: ["PostgreSQL (Neon)", "Render web service", "Brevo email"] },
    ],
    screenshots: [
      { src: "/projects/shelfscanner/landing.webp", alt: "ShelfScanner landing page with a 3D book and recognition callouts", caption: "Landing — computer vision, OCR and recommendations in one app", width: 1264, height: 665 },
      { src: "/projects/shelfscanner/dashboard.webp", alt: "ShelfScanner home dashboard", caption: "Personal dashboard", width: 1264, height: 665 },
      { src: "/projects/shelfscanner/scan.webp", alt: "Scan a book screen with camera frame", caption: "Scan a book", width: 1264, height: 665 },
      { src: "/projects/shelfscanner/catalog.webp", alt: "Browse the catalog by genre", caption: "Catalog browsing by genre", width: 1264, height: 665 },
    ],
    links: { live: "https://shelfscanner-web-8a5a.onrender.com/" },
    hue: 42,
    icon: "book",
  },
  {
    slug: "credit-risk-engine",
    name: "Credit Risk Engine",
    subtitle: "Enterprise Credit Default Prediction",
    category: "Machine Learning",
    status: "Live",
    tagline: "Credit decisions backed by measurable risk intelligence.",
    summary:
      "An enterprise-style ML platform that predicts loan default probability with a tuned XGBoost model, turns it into a risk score and band, and tracks every decision on a live dashboard.",
    overview:
      "The Enterprise Credit Risk Engine is a production-style fintech ML platform. An underwriter enters an applicant's profile — age, income, home ownership, employment length, loan intent, grade, amount, interest rate and credit history — and the engine returns a calibrated default probability, a 0–100 risk score and a Low / Medium / High band. The API accepts only the model's inference features (never the target), and a dashboard tracks prediction history, risk distribution, trend and the real trained-model metrics.",
    highlights: [
      { value: "0.934", label: "accuracy" },
      { value: "0.950", label: "ROC-AUC" },
      { value: "0.969", label: "precision" },
    ],
    explanation: {
      what: "A credit-default prediction service with an underwriting form, risk scoring, prediction history and a model-performance dashboard.",
      problem:
        "Lending decisions need a consistent, measurable estimate of default risk — not gut feel — and that estimate has to be explainable to the people using it.",
      audience: "Credit analysts, underwriters and fintech teams evaluating loan applications.",
      value:
        "A single form returns default probability, score and risk band in seconds, with the model's real evaluation metrics visible next to every decision.",
    },
    features: [
      { title: "Underwriting workspace", description: "Submit exactly the model's inference features: age, income, home ownership, employment, loan intent, grade, amount, rate and credit history." },
      { title: "Default probability & score", description: "Calibrated default probability converted to a 0–100 score and a Low / Medium / High band." },
      { title: "Risk dashboard", description: "Totals by band, a risk-distribution donut and a default-probability trend over time." },
      { title: "Prediction history", description: "Every analysis is logged with time, band, probability, score and outcome." },
      { title: "Model info", description: "The trained model's real metrics — accuracy, precision, recall, F1, ROC-AUC and PR-AUC — shown in the app." },
      { title: "Leak-safe API", description: "The target is never accepted from the client; only inference features reach the model." },
    ],
    stack: ["Python", "XGBoost", "REST API", "Interactive charts", "HTML / CSS / JavaScript", "Render"],
    architecture: [
      { title: "Client", items: ["Underwriting form", "Risk dashboard", "History · Model info"] },
      { title: "API", items: ["Prediction endpoint", "Feature validation", "Health check"] },
      { title: "Model", items: ["XGBoost classifier", "Probability calibration", "Score & band mapping"] },
      { title: "Ops", items: ["Saved model artefact", "Metrics report", "Render deployment"] },
    ],
    screenshots: [
      { src: "/projects/credit-risk-engine/dashboard.webp", alt: "Credit risk dashboard with totals, risk distribution and trend", caption: "Risk dashboard", width: 1264, height: 665 },
      { src: "/projects/credit-risk-engine/landing.webp", alt: "Credit Risk Engine landing page", caption: "Landing — API online", width: 1264, height: 665 },
      { src: "/projects/credit-risk-engine/risk-analysis.webp", alt: "Analyze credit risk form", caption: "Underwriting workspace", width: 1264, height: 665 },
      { src: "/projects/credit-risk-engine/model-performance.webp", alt: "XGBoost model performance metrics and recent predictions", caption: "Model performance & recent predictions", width: 1264, height: 665 },
    ],
    results: [
      { label: "Accuracy", value: "0.934", note: "XGBoost, held-out test set" },
      { label: "ROC-AUC", value: "0.950", note: "PR-AUC 0.906" },
      { label: "Precision / Recall", value: "0.969 / 0.721", note: "F1 0.827" },
    ],
    links: { live: "https://enterprise-credit-risk-engine-1.onrender.com/" },
    hue: 214,
    icon: "chart",
  },
  {
    slug: "traffic-detection",
    name: "Traffic Detection System",
    subtitle: "Real-Time AI Traffic Monitoring",
    category: "Computer Vision",
    status: "In development",
    tagline: "Every vehicle detected, tracked and counted — live.",
    summary:
      "A real-time computer-vision system that detects, tracks and counts vehicles from road video to measure traffic flow and congestion. Currently being built.",
    overview:
      "The Traffic Detection System reads live or recorded road video and turns it into numbers a city can act on: every vehicle is detected, classified, tracked across frames and counted as it crosses a line, producing flow, density and congestion readings per lane. This project is in active development — the page will be updated with screenshots, metrics and a live demo as milestones land.",
    explanation: {
      what: "A computer-vision pipeline and dashboard for detecting, classifying, tracking and counting vehicles in road video.",
      problem: "Traffic counts are still often manual or based on expensive sensors. A camera and a model can measure flow continuously.",
      audience: "Traffic authorities, smart-city teams and researchers.",
    },
    roadmap: [
      { step: "Problem definition & dataset collection" },
      { step: "Object detection model for vehicle classes" },
      { step: "Multi-object tracking across frames" },
      { step: "Line-crossing counts, speed & density per lane" },
      { step: "Live dashboard and deployment" },
    ],
    hue: 18,
    icon: "car",
  },
  {
    slug: "ai-pc-agent",
    name: "AI Agent to Control PC",
    subtitle: "Autonomous Computer-Use Agent",
    category: "AI Agents",
    status: "In development",
    tagline: "Tell it the goal. It sees the screen and does the work.",
    summary:
      "A JARVIS-style AI agent that understands a spoken or typed goal, looks at the screen and operates the mouse and keyboard to complete multi-step tasks on a desktop computer. Currently being built.",
    overview:
      "This agent closes the loop between language models and the desktop. Given a goal, it captures the screen, understands what is on it, plans the next step and acts through the mouse and keyboard — then checks the result and continues until the task is done, with confirmations before anything risky. This project is in active development; demos and architecture details will be published here as it matures.",
    explanation: {
      what: "An autonomous agent that observes the screen and controls the mouse and keyboard to carry out tasks on a PC.",
      problem: "Repetitive multi-app desktop work wastes hours and can't be automated with simple scripts when interfaces change.",
      audience: "Power users, assistants and teams automating desktop workflows.",
    },
    roadmap: [
      { step: "Agent design: perceive → plan → act → verify loop" },
      { step: "Screen capture and UI understanding" },
      { step: "Mouse & keyboard action layer with safety confirmations" },
      { step: "Voice commands and memory of past tasks" },
      { step: "Public demo" },
    ],
    hue: 280,
    icon: "bot",
  },
];

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return { prev, next };
}

export function getRelatedProjects(slug: string, count = 3) {
  const current = getProject(slug);
  if (!current) return [];
  const others = projects.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...same, ...rest].slice(0, count);
}

export function projectThumbnail(p: Project) {
  return p.thumbnail || p.screenshots?.[0]?.src;
}
