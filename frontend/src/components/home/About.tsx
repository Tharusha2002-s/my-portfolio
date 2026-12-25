import Link from "next/link";

const facts = [
  { term: "Education", detail: "BSc (Hons) in Software Engineering, Sabaragamuwa University of Sri Lanka. Expected 2027." },
  { term: "Focus", detail: "Full-stack architecture and AI/ML" },
  { term: "Working with", detail: "Python, Next.js, PostgreSQL, Docker, PyTorch" },
  { term: "Location", detail: "Sri Lanka (GMT+5:30)" },
  { term: "Status", detail: "Available for internships and projects" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <h2 className="title">About me</h2>
        <p className="mt-10 max-w-[60rem] text-2xl font-light leading-snug tracking-tight text-ink sm:text-3xl lg:mt-16 lg:text-[2.75rem] lg:leading-[1.2]">
          I&apos;m a Software Engineering undergraduate who builds scalable web applications with
          Next.js, TypeScript and Docker, while diving deep into AI and machine learning with Python.
        </p>
        <div className="mt-12 grid gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="max-w-md leading-relaxed">
              My engineering journey is driven by practical problem-solving, from TitanCore, a platform
              for a construction company, to RoadAware, which helps citizens report road hazards. When
              I&apos;m not coding, I&apos;m exploring cloud infrastructure and training neural models.
            </p>
            <Link href="/resume" className="link-line mt-6">
              View resume <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <dl className="border-b border-line">
            {facts.map(({ term, detail }) => (
              <div key={term} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-muted">{term}</dt>
                <dd className="text-ink">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
