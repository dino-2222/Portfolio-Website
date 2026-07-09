import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { ProgrammingShowcase } from "@/components/sections/ProgrammingShowcase";
import { Experience } from "@/components/sections/Experience";
import { GithubSection } from "@/components/sections/GithubSection";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ProgrammingShowcase />
      <Experience />
      <GithubSection />
      <Resume />
      <Contact />
    </>
  );
}
