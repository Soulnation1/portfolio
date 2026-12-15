import { getPortfolioData } from "@/lib/data";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WorkedWith from "@/components/WorkedWith";
import Projects from "@/components/Projects";
import Stats from "@/components/Stats";
import Technologies from "@/components/Technologies";
import AboutSkillsExperience from "@/components/AboutSkillsExperience";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      <Header profile={data.profile} />
      <main>
        <Hero profile={data.profile} />
        <WorkedWith experience={data.experience} />
        <Projects projects={data.projects} />
        <Stats stats={data.stats} coreSkills={data.profile.coreSkills} />
        <Technologies technologies={data.technologies} />
        <AboutSkillsExperience
          profile={data.profile}
          skills={data.skills}
          experience={data.experience}
        />
        <CTA profile={data.profile} />
      </main>
      <Footer name={data.profile.name} />
    </>
  );
}
