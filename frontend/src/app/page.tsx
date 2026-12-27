import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import Hero from "@/components/home/Hero";
import TechRow from "@/components/home/TechRow";
import Projects from "@/components/home/Projects";
import Services from "@/components/home/Services";
import Skills from "@/components/home/Skills";
import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import { getContent, getProjects, getSkills } from "@/lib/backend";
import { SITE_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tharusha Sangeeth",
  jobTitle: "Full-Stack Developer",
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  affiliation: { "@type": "CollegeOrUniversity", name: "Sabaragamuwa University of Sri Lanka" },
};

export default async function Home() {
  const [projects, skills, content] = await Promise.all([getProjects(), getSkills(), getContent()]);
  const schema = { ...personSchema, sameAs: [content.github, content.linkedin] };

  return (
    <PageTransition>
      <main id="main" className="grid-paper">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        <Hero />
        <TechRow skills={skills} />
        <Services content={content} />
        <Projects projects={projects} />
        <About content={content} />
        <Skills skills={skills} />
        <Contact />
      </main>
    </PageTransition>
  );
}
