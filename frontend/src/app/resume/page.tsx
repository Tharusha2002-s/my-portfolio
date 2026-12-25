import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/ui/PrintButton";
import { ArrowLeft } from "@/components/ui/Icons";
import { getProjects, getSkills } from "@/lib/backend";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Résumé",
  description: "Education, technical skills and projects of Tharusha Sangeeth, Software Engineering undergraduate and full-stack developer.",
  alternates: { canonical: "/resume" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-3 border-t border-line py-7 sm:grid-cols-[9rem_1fr] print:grid-cols-[7rem_1fr] print:py-2.5">
      <h2 className="font-semibold">{title}</h2>
      <div>{children}</div>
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
    <main id="main" className="print-page shell max-w-4xl! pb-20 pt-28">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="btn btn-quiet"><ArrowLeft /> Home</Link>
        <PrintButton />
      </div>

      <article className="panel print-sheet p-6 sm:p-12 print:text-[0.78rem]">
        <header className="pb-8 print:pb-4">
          <h1 className="display text-[clamp(2.25rem,6vw,3.5rem)]">Tharusha Sangeeth</h1>
          <p className="mt-3 text-lg print:text-base">
            Software Engineering undergraduate, full-stack developer and aspiring AI/ML engineer
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem] print:text-[0.78rem]">
            <li className="flex min-h-9 items-center print:min-h-0">Sri Lanka</li>
            <li><a href={`mailto:${EMAIL}`} className="text-link inline-flex min-h-9 items-center break-all print:min-h-0">{EMAIL}</a></li>
            <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-9 items-center print:min-h-0">github.com/Tharusha2002-s</a></li>
            <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-9 items-center print:min-h-0">LinkedIn</a></li>
          </ul>
        </header>

        <Section title="Summary">
          <p className="leading-relaxed">
            Passionate and detail-oriented Software Engineering undergraduate with hands-on
            experience in developing full-stack web applications using Next.js, React, Node.js, and
            TypeScript. Adept at building performant architectures, intuitive user interfaces, and
            robust backend APIs. Actively expanding into AI and machine learning engineering with
            Python, deep learning algorithms, and cloud-native DevOps architectures.
          </p>
        </Section>

        <Section title="Education">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-semibold">BSc (Hons) in Software Engineering</h3>
            <p className="text-muted">Expected 2027</p>
          </div>
          <p className="mt-1">Sabaragamuwa University of Sri Lanka, Faculty of Computing</p>
          <p className="mt-2 text-muted">
            Relevant coursework: Data Structures & Algorithms, Object-Oriented Programming, Database
            Management Systems, Software Architecture, Web Application Development, Operating Systems.
          </p>
        </Section>

        <Section title="Technical skills">
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 print:grid-cols-2 print:gap-y-1.5">
            {[...skillsByCategory].map(([category, names]) => (
              <div key={category}>
                <dt className="font-semibold text-ink">{category}</dt>
                <dd>{names.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Projects">
          <div className="space-y-6 print:space-y-3">
            {projects.map((project) => (
              <div key={project.id} className="print-keep">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="text-muted">{project.category}</p>
                </div>
                <p className="mt-1 leading-relaxed">{project.description}</p>
                <p className="mt-1 text-muted">{project.technologies.join(", ")}</p>
              </div>
            ))}
          </div>
        </Section>
      </article>
    </main>
  );
}
