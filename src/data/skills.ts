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
    id: "languages",
    title: "Programming Languages",
    icon: "code",
    blurb: "Core languages I write production code in.",
    skills: [
      { name: "Python", projects: ["medinet"] },
      { name: "TypeScript", projects: ["medinet"] },
      { name: "SQL", projects: ["medinet"] },
    ],
  },
  {
    id: "ml",
    title: "AI & Machine Learning",
    icon: "brain",
    blurb: "Building, training and evaluating predictive models.",
    skills: [
      { name: "Machine Learning", projects: ["medinet"] },
      { name: "Deep Learning" },
      { name: "Artificial Neural Networks" },
      { name: "Supervised Learning" },
      { name: "Unsupervised Learning", projects: ["medinet"] },
      { name: "Model Training & Evaluation" },
    ],
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    icon: "text",
    blurb: "Turning raw text into features, labels and answers.",
    skills: [
      { name: "Text Preprocessing" },
      { name: "Tokenization" },
      { name: "TF-IDF", projects: ["medinet"] },
      { name: "Bag of Words" },
      { name: "Text Classification" },
      { name: "Sentiment Analysis" },
      { name: "NLP Applications", projects: ["medinet"] },
    ],
  },
  {
    id: "python",
    title: "Python Ecosystem",
    icon: "python",
    blurb: "The scientific Python stack for data and modelling.",
    skills: [
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "Matplotlib" },
      { name: "Scikit-learn", projects: ["medinet"] },
    ],
  },
  {
    id: "dl",
    title: "Deep Learning Frameworks",
    icon: "layers",
    blurb: "Frameworks for neural network design and training.",
    // PyTorch intentionally left out until you confirm it.
    skills: [{ name: "TensorFlow" }, { name: "Keras" }],
  },
  {
    id: "web",
    title: "Web Development & APIs",
    icon: "globe",
    blurb: "Shipping models behind APIs and interfaces.",
    skills: [
      { name: "FastAPI", projects: ["medinet"] },
      { name: "Streamlit" },
      { name: "REST APIs", projects: ["medinet"] },
      { name: "Next.js", projects: ["medinet"] },
      { name: "React", projects: ["medinet"] },
      { name: "Tailwind CSS", projects: ["medinet"] },
    ],
  },
  {
    id: "backend",
    title: "Back End & Data",
    icon: "server",
    blurb: "Databases, background jobs and deployment.",
    skills: [
      { name: "PostgreSQL", projects: ["medinet"] },
      { name: "SQLAlchemy", projects: ["medinet"] },
      { name: "Alembic", projects: ["medinet"] },
      { name: "Redis", projects: ["medinet"] },
      { name: "Celery", projects: ["medinet"] },
      { name: "Docker", projects: ["medinet"] },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    icon: "wrench",
    blurb: "Daily tools for writing, versioning and exploring code.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "PyCharm" },
      { name: "VS Code" },
      { name: "Jupyter Notebook" },
    ],
  },
];
