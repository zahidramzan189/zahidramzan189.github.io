import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Resume } from "@/components/sections/Resume";
import { Projects } from "@/components/sections/Projects";
import { GithubSection } from "@/components/sections/GithubSection";
import { Contact } from "@/components/sections/Contact";
import { VelocityMarquee } from "@/components/fx/VelocityMarquee";
import { getCvInfo } from "@/lib/cv";
import { sectionVisibility } from "@/lib/content";

export default async function Home() {
  const cv = await getCvInfo();

  // Strongest content first: work, then who I am, then the details.
  const order = ["projects", "about", "skills", "resume", sectionVisibility.github() && "github", "contact"].filter(Boolean) as string[];
  const n = (id: string) => String(order.indexOf(id) + 1).padStart(2, "0");

  return (
    <>
      <Hero cv={cv} />
      <section aria-hidden="true" className="relative border-y border-line bg-surface py-4">
        <VelocityMarquee
          size="sm"
          items={["Machine Learning", "Computer Vision", "NLP", "XGBoost", "scikit-learn", "FastAPI", "Next.js", "PostgreSQL", "AI Agents"]}
        />
      </section>
      <Projects index={n("projects")} />
      <About index={n("about")} />
      <Skills index={n("skills")} />
      <Resume cv={cv} index={n("resume")} />
      {sectionVisibility.github() && <GithubSection index={n("github")} />}
      <Contact index={n("contact")} />
    </>
  );
}
