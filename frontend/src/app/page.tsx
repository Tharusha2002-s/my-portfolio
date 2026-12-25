import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import Services from "@/components/home/Services";
import Skills from "@/components/home/Skills";
import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import { getProjects, getSkills } from "@/lib/backend";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from "@/lib/site";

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
  sameAs: [GITHUB_URL, LINKEDIN_URL],
};

export default async function Home() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()]);

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero projects={projects} />
      <Projects projects={projects} />
      <Services />
      <Skills skills={skills} projects={projects} />
      <About />
      <Contact />
    </main>
  );
}
