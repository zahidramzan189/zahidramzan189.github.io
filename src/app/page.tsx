import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Resume } from "@/components/sections/Resume";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { GithubSection } from "@/components/sections/GithubSection";
import { LinkedinSection } from "@/components/sections/LinkedinSection";
import { Contact } from "@/components/sections/Contact";
import { VelocityMarquee } from "@/components/fx/VelocityMarquee";
import { getCvInfo } from "@/lib/cv";
import { sectionVisibility } from "@/lib/content";
import { showPlaceholders } from "@/config/site";
import { journey } from "@/data/journey";
import { visible } from "@/lib/utils";

export default async function Home() {
  const cv = await getCvInfo();

  // Number sections in the order they actually render.
  const order = [
    "about",
    "skills",
    sectionVisibility.education() && "education",
    "projects",
    "resume",
    visible(journey, showPlaceholders).length > 0 && "journey",
    sectionVisibility.github() && "github",
    "contact",
  ].filter(Boolean) as string[];
  const n = (id: string) => String(order.indexOf(id) + 1).padStart(2, "0");

  return (
    <>
      <Hero cv={cv} />
      <section aria-hidden="true" className="relative -rotate-2 border-y border-line bg-surface py-6">
        <VelocityMarquee items={["Machine Learning", "Computer Vision", "XGBoost", "NLP", "FastAPI", "Next.js", "AI Agents"]} />
      </section>
      <About index={n("about")} />
      <Skills index={n("skills")} />
      {sectionVisibility.education() && <Education index={n("education")} />}
      <Projects index={n("projects")} />
      <section aria-hidden="true" className="py-10">
        <VelocityMarquee items={["Shipped", "Deployed", "Live", "Measured", "Explainable"]} outline baseVelocity={2} />
      </section>
      <Resume cv={cv} index={n("resume")} />
      <Journey index={n("journey")} />
      {sectionVisibility.github() && <GithubSection index={n("github")} />}
      {sectionVisibility.linkedin() && <LinkedinSection />}
      <Contact index={n("contact")} />
    </>
  );
}
