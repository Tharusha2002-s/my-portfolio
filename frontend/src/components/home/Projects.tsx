"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Project } from "@/utils/api";

function getProjectImage(project: Project): string {
  if (project.image?.trim()) return project.image.trim();
  const title = project.title.toLowerCase();
  if (title.includes("titancore")) return "/projects/titancore.jpg";
  if (title.includes("roadaware")) return "/projects/roadaware-map.svg";
  return "/projects/portfolio.jpg";
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState("All");
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))],
    [projects]
  );
  const visible = projects.filter((project) => selected === "All" || project.category === selected);

  return (
    <section id="projects" className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title">Portfolio</h2>
          {categories.length > 2 && (
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-6">
              {categories.map((category) => (
                <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)} className="filter">
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 lg:mt-16">
          {visible.map((project) => {
            const image = getProjectImage(project);
            return (
              <article key={project.id} className="project reveal grid items-center gap-x-16 gap-y-7 border-t border-line py-10 lg:grid-cols-[1fr_1.3fr] lg:py-16">
                <div className="max-lg:order-last">
                  <h3 className="text-3xl font-light tracking-tight text-ink sm:text-4xl lg:text-5xl">{project.title}</h3>
                  <p className="mt-5 max-w-lg leading-relaxed">{project.description}</p>
                  <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
                    <span className="sr-only">Built with </span>
                    {project.technologies.join(", ")}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-8">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-line">
                        Live demo<span className="sr-only"> of {project.title}</span> <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-line">
                        Source code<span className="sr-only"> of {project.title}</span> <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-white">
                  <Image
                    src={image}
                    alt={`Preview of ${project.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    unoptimized={!image.startsWith("/")}
                    className="photo object-cover object-top"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
