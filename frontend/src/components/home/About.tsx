import Link from "next/link";
import type { SiteContent } from "@/lib/content";

export default function About({ content }: { content: SiteContent }) {
  const facts = [
    { term: "Education", detail: content.factEducation },
    { term: "Focus", detail: content.factFocus },
    { term: "Location", detail: content.factLocation },
    { term: "Status", detail: content.factStatus },
  ];

  return (
    <section id="about" className="section pb-0!">
      <div className="shell reveal flex flex-col items-center text-center">
        <h2 className="title">{content.aboutTitle}</h2>
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
          {content.aboutText.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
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
