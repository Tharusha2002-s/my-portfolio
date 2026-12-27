import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageTransition from "@/components/layout/PageTransition";
import PrintButton from "@/components/ui/PrintButton";
import { getProjects, getSkills } from "@/lib/backend";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Resume",
  description: "Education, technical skills and projects of Tharusha Sangeeth, Software Engineering undergraduate and full-stack developer.",
  alternates: { canonical: "/resume" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-5 border-t border-line py-10 lg:grid-cols-[16rem_1fr] lg:py-14 print:grid-cols-[7rem_1fr] print:gap-x-6 print:py-3">
      <h2 className="text-xl font-bold text-ink print:text-xs">{title}</h2>
      <div className="max-w-3xl print:max-w-none print:text-[0.8125rem] print:leading-normal">{children}</div>
    </section>
  );
}

export default async function ResumePage() {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()]);

  const skillsByCategory = new Map<string, string[]>();
  for (const { category, name } of skills) {
    const group = category || "General";
    skillsByCategory.set(group, [...(skillsByCategory.get(group) ?? []), name]);
  }

  return (
    <PageTransition>
      <main id="main" className="bg-panel pb-16 pt-32 lg:pt-44 print:p-0">
        <div className="shell print:p-0">
        <h1 className="title print:text-2xl!">
          <span className="no-print" aria-hidden="true">Resume</span>
          <span className="sr-only print:not-sr-only">Tharusha Sangeeth</span>
        </h1>
        <div className="mt-8 flex flex-wrap items-end lg:flex-nowrap justify-between gap-x-10 gap-y-6 pb-12 lg:pb-16 print:mt-2 print:pb-4">
          <div>
            <p className="text-lg text-ink sm:text-xl print:text-sm">
              <span className="print:hidden">Tharusha Sangeeth, </span>Software Engineering undergraduate, full-stack developer and aspiring AI/ML engineer
            </p>
            <p className="mt-2 flex flex-wrap gap-x-7 print:mt-1 print:text-xs">
              <a href={`mailto:${EMAIL}`} className="link-line print:min-h-0">{EMAIL}</a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link-line print:min-h-0">{GITHUB_URL.replace("https://", "")}</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-line print:min-h-0">LinkedIn</a>
              <span className="inline-flex min-h-11 items-center print:min-h-0">Sri Lanka</span>
            </p>
          </div>
          <div className="no-print shrink-0"><PrintButton /></div>
        </div>

        <Section title="Summary">
          <p className="leading-relaxed print:leading-normal">
            Passionate and detail-oriented Software Engineering undergraduate with hands-on experience
            in developing full-stack web applications using Next.js, React, Node.js, and TypeScript.
            Adept at building performant architectures, intuitive user interfaces, and robust backend APIs.
            Actively expanding into AI &amp; Machine Learning engineering with Python, deep learning algorithms,
            and cloud-native DevOps architectures.
          </p>
        </Section>

        <Section title="Education">
          <h3 className="text-xl font-bold text-ink print:text-sm">BSc (Hons) in Software Engineering</h3>
          <p className="mt-1">Sabaragamuwa University of Sri Lanka, Faculty of Computing. Expected 2027.</p>
          <p className="mt-4 leading-relaxed text-muted print:mt-1 print:leading-normal">
            Relevant coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, Database
            Management Systems, Software Architecture, Web Application Development, Operating Systems.
          </p>
        </Section>

        <Section title="Skills">
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 print:grid-cols-2 print:gap-y-1.5">
            {[...skillsByCategory].map(([category, names]) => (
              <div key={category}>
                <dt className="text-muted">{category}</dt>
                <dd className="text-ink">{names.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Projects">
          <div className="space-y-9 print:space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="break-inside-avoid">
                <h3 className="text-xl font-bold text-ink print:text-sm">{project.title}</h3>
                <p className="mt-2 leading-relaxed print:mt-0.5 print:leading-normal">{project.description}</p>
                <p className="mt-2 text-[0.9375rem] text-muted print:mt-0.5 print:text-xs">{project.technologies.join(", ")}</p>
              </div>
            ))}
          </div>
        </Section>
        </div>
      </main>
    </PageTransition>
  );
}
