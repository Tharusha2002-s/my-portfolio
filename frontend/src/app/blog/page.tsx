import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: "Blog & Notes",
  description: "Technical writings, engineering thoughts, and tutorials by Tharusha Sangeeth.",
  alternates: { canonical: "/blog" },
};

const articles = [
  {
    title: "Architecting Full-Stack Applications with Next.js App Router",
    summary:
      "A deep dive into server components, server actions, route handlers, and state management patterns for enterprise applications.",
    tags: ["Next.js", "Architecture", "Full-Stack"],
    status: "Upcoming",
  },
  {
    title: "Building Interactive Geospatial Hazard Trackers with Leaflet & React",
    summary:
      "Lessons learned from engineering RoadAware: handling real-time coordinates, geofencing, and map performance optimizations.",
    tags: ["React", "Leaflet", "GIS"],
    status: "Upcoming",
  },
  {
    title: "Practical Docker & Containerization for Software Engineering Students",
    summary:
      "How to set up reproducible multi-container developer environments with Docker Compose, PostgreSQL, and Node.js.",
    tags: ["DevOps", "Docker", "Containers"],
    status: "Upcoming",
  },
];

export default function BlogPage() {
  return (
    <PageTransition>
      <main id="main" className="min-h-svh bg-panel pb-24 pt-32 lg:pb-36 lg:pt-44">
        <div className="shell">
        <h1 className="title">Blog</h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed">
          Documenting my learnings, software engineering insights, and tutorials across web
          development, DevOps, and database architectures.
        </p>
        <div className="mt-14 border-b border-line lg:mt-20">
          {articles.map((article) => (
            <article key={article.title} className="grid gap-x-16 gap-y-4 border-t border-line py-9 lg:grid-cols-[1.3fr_1fr] lg:py-12">
              <h2 className="text-xl font-bold leading-snug text-ink sm:text-2xl lg:text-3xl">
                {article.title}
              </h2>
              <div>
                <p className="leading-relaxed">{article.summary}</p>
                <p className="mt-4 text-[0.9375rem] text-muted">{article.tags.join(", ")}</p>
                <p className="mt-1 text-[0.9375rem] font-medium text-ink">{article.status}</p>
              </div>
            </article>
          ))}
        </div>
        </div>
      </main>
    </PageTransition>
  );
}
