import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { ProgrammingShowcase } from "@/components/sections/ProgrammingShowcase";
import { Experience } from "@/components/sections/Experience";
import { GithubSection } from "@/components/sections/GithubSection";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";
import { getPortfolioData } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      <Navbar site={data.site} />
      <main>
        <Hero site={data.site} />
        <About about={data.about} siteName={data.site.name} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
        <ProgrammingShowcase systems={data.systems} />
        <Experience experience={data.experience} />
        <GithubSection site={data.site} />
        <Resume site={data.site} />
        <Contact site={data.site} />
      </main>
      <Footer site={data.site} />
    </>
  );
}
