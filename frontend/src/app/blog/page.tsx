import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical writings, engineering thoughts, and tutorials by Tharusha Sangeeth.",
  alternates: { canonical: "/blog" },
};

const articles = [
  {
    slug: "building-scalable-fullstack-apps-with-nextjs",
    title: "Architecting Full-Stack Applications with Next.js App Router",
    summary:
      "A deep dive into server components, server actions, route handlers, and state management patterns for enterprise applications.",
    tags: ["Next.js", "Architecture", "Full-Stack"],
    status: "Upcoming",
  },
  {
    slug: "geospatial-mapping-leaflet-react",
    title: "Building Interactive Geospatial Hazard Trackers with Leaflet & React",
    summary:
      "Lessons learned from engineering RoadAware: handling real-time coordinates, geofencing, and map performance optimizations.",
    tags: ["React", "Leaflet", "GIS"],
    status: "Upcoming",
  },
  {
    slug: "docker-devops-for-undergrads",
    title: "Practical Docker & Containerization for Software Engineering Students",
    summary:
      "How to set up reproducible multi-container developer environments with Docker Compose, PostgreSQL, and Node.js.",
    tags: ["DevOps", "Docker", "Containers"],
    status: "Upcoming",
  },
];

export default function BlogPage() {
  return (
    <main id="main" className="shell max-w-4xl! min-h-screen pb-20 pt-28">
      <Link href="/" className="btn btn-quiet"><ArrowLeft /> Home</Link>

      <h1 className="enter display mt-12 text-[clamp(2.5rem,7vw,4.5rem)]">Engineering blog</h1>
      <p className="enter mt-5 max-w-2xl text-lg leading-relaxed">
        Notes on what I&apos;m learning across web development, DevOps and database architecture.
        These articles are on the way.
      </p>

      <div className="mt-14">
        {articles.map((article) => (
          <article key={article.slug} className="reveal border-t border-line py-9">
            <h2 className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">{article.title}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed">{article.summary}</p>
            <p className="mt-4 text-[0.9375rem] text-muted">
              <span className="font-medium text-accent">{article.status}</span>
              <span className="ml-4">{article.tags.join(", ")}</span>
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
