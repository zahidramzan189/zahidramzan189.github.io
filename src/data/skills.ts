/**
 * TECHNICAL SKILLS — no percentages, no self-ratings.
 * `projects` lists project slugs where the skill is used; the site links them
 * as evidence. Add a slug once a project's details are confirmed.
 */

export type Skill = { name: string; projects?: string[] };
export type SkillCategory = {
  id: string;
  title: string;
  icon: "code" | "brain" | "text" | "python" | "layers" | "wrench" | "globe" | "server";
  blurb: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ml",
    title: "Machine Learning",
    icon: "brain",
    blurb: "Building, training and evaluating models that go into products.",
    skills: [
      { name: "scikit-learn", projects: ["medinet"] },
      { name: "XGBoost", projects: ["credit-risk-engine"] },
      { name: "TensorFlow" },
      { name: "Keras" },
      { name: "Supervised Learning", projects: ["credit-risk-engine"] },
      { name: "Unsupervised Learning", projects: ["medinet"] },
      { name: "Neural Networks" },
      { name: "Feature Engineering" },
      { name: "Model Evaluation", projects: ["credit-risk-engine"] },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    blurb: "What I write production code in.",
    skills: [
      { name: "Python", projects: ["medinet"] },
      { name: "TypeScript", projects: ["medinet"] },
      { name: "SQL", projects: ["medinet"] },
    ],
  },
  {
    id: "nlp",
    title: "NLP & Computer Vision",
    icon: "text",
    blurb: "Text and image understanding in shipped features.",
    skills: [
      { name: "TF-IDF Search", projects: ["medinet"] },
      { name: "Intent Classification", projects: ["medinet"] },
      { name: "Sentiment Analysis" },
      { name: "OCR", projects: ["shelfscanner"] },
      { name: "Keypoint Matching", projects: ["shelfscanner"] },
      { name: "Anomaly Detection", projects: ["medinet"] },
      { name: "Demand Forecasting", projects: ["medinet"] },
    ],
  },
  {
    id: "web",
    title: "APIs & Front End",
    icon: "globe",
    blurb: "Putting models behind APIs and interfaces.",
    skills: [
      { name: "FastAPI", projects: ["medinet"] },
      { name: "REST APIs", projects: ["credit-risk-engine"] },
      { name: "Next.js", projects: ["medinet"] },
      { name: "React", projects: ["medinet"] },
      { name: "Tailwind CSS", projects: ["medinet"] },
      { name: "Streamlit" },
    ],
  },
  {
    id: "backend",
    title: "Back End & Deployment",
    icon: "server",
    blurb: "Databases, background jobs and hosting.",
    skills: [
      { name: "PostgreSQL", projects: ["medinet"] },
      { name: "SQLAlchemy", projects: ["medinet"] },
      { name: "Alembic", projects: ["medinet"] },
      { name: "Redis", projects: ["medinet"] },
      { name: "Celery", projects: ["medinet"] },
      { name: "Docker", projects: ["medinet"] },
      { name: "Render", projects: ["medinet"] },
    ],
  },
  {
    id: "tools",
    title: "Data & Developer Tools",
    icon: "python",
    blurb: "Exploring data and shipping code.",
    skills: [{ name: "NumPy" }, { name: "Pandas" }, { name: "Matplotlib" }, { name: "Jupyter" }, { name: "Git" }, { name: "GitHub" }],
  },
];
