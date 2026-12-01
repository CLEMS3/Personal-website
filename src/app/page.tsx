import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Beyond, Education, Skills } from "@/components/education-skills";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}
