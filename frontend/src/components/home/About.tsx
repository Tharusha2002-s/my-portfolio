import Link from "next/link";

const facts = [
  { term: "Status", detail: "Available for internships and projects" },
  { term: "Core focus", detail: "Full-stack architecture and AI/ML" },
  { term: "Working with", detail: "Python, Next.js, PostgreSQL, Docker, PyTorch" },
  { term: "Location", detail: "Sri Lanka (GMT+5:30)" },
];

const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Management Systems",
  "Software Architecture",
  "Web Application Development",
  "Operating Systems",
];

export default function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="section-title">Engineering reliable systems with curiosity and purpose</h2>
          <div className="mt-7 max-w-[38rem] space-y-5 text-lg leading-relaxed">
            <p>
              I specialise in building scalable web architectures with Next.js, TypeScript and
              Docker, while actively diving deep into AI and machine learning with Python.
            </p>
            <p>
              My engineering journey is driven by practical problem-solving, from TitanCore, a
              platform for a construction company, to RoadAware, which helps citizens report road
              hazards.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m exploring cloud infrastructure, automated CI/CD
              workflows, and training neural models for computer vision and NLP tasks.
            </p>
          </div>
          <Link href="/resume" className="btn btn-quiet mt-8">
            View résumé
          </Link>
        </div>

        <div className="space-y-10">
          <div className="reveal relative border-l-2 border-line-strong pl-7">
            <span aria-hidden="true" className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent ring-4 ring-canvas" />
            <h3 className="text-xl font-semibold tracking-tight">BSc (Hons) in Software Engineering</h3>
            <p className="mt-1.5">Sabaragamuwa University of Sri Lanka, Faculty of Computing</p>
            <p className="mt-1 text-muted">Expected 2027</p>
            <h4 className="mt-5 text-[0.9375rem] font-semibold text-ink">Relevant coursework</h4>
            <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-[0.9375rem] sm:grid-cols-2">
              {coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>

          <dl className="reveal">
            {facts.map(({ term, detail }) => (
              <div key={term} className="grid gap-x-6 gap-y-0.5 border-t border-line py-3.5 sm:grid-cols-[8rem_1fr]">
                <dt className="text-muted">{term}</dt>
                <dd className="font-medium text-ink">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
