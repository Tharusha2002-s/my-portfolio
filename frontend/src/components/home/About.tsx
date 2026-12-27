import Link from "next/link";

const facts = [
  { term: "Education", detail: "BSc (Hons) in Software Engineering, expected 2027" },
  { term: "Focus", detail: "Full-stack architecture and AI/ML" },
  { term: "Location", detail: "Sri Lanka (GMT+5:30)" },
  { term: "Status", detail: "Available for internships and projects" },
];

export default function About() {
  return (
    <section id="about" className="section pb-0!">
      <div className="shell reveal flex flex-col items-center text-center">
        <h2 className="title">About me</h2>
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
          <p>
            I&apos;m a Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka. I
            build scalable web applications with Next.js, TypeScript and Docker, while diving deep into
            AI and machine learning with Python.
          </p>
          <p>
            My engineering journey is driven by practical problem-solving, from TitanCore, a platform
            for a construction company, to RoadAware, which helps citizens report road hazards.
          </p>
        </div>
        <Link href="/resume" className="btn btn-light mt-9">View my CV</Link>
        <dl className="mt-14 grid w-full gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ term, detail }) => (
            <div key={term}>
              <dt className="text-muted">{term}</dt>
              <dd className="mx-auto mt-1 max-w-60 font-bold text-ink">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
