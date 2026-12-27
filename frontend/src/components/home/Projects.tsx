"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowOut, GitHubIcon } from "@/components/ui/Icons";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { Project } from "@/utils/api";

function getProjectImage(project: Project): string {
  if (project.image?.trim()) return project.image.trim();
  const title = project.title.toLowerCase();
  if (title.includes("titancore")) return "/projects/titancore.jpg";
  if (title.includes("roadaware")) return "/projects/roadaware-map.svg";
  return "/projects/portfolio.jpg";
}

export default function Projects({ projects }: { projects: Project[] }) {
  const { projectsTitle } = useSiteContent();
  const [selected, setSelected] = useState("All");
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))],
    [projects]
  );
  const visible = projects.filter((project) => selected === "All" || project.category === selected);

  return (
    <section id="projects" className="panel section">
      <div className="shell">
        <div className="reveal flex flex-col items-center text-center">
          <h2 className="title max-w-[16em]">{projectsTitle}</h2>
          <p className="tag mt-7">Projects</p>
        </div>
        {categories.length > 2 && (
          <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap justify-center gap-1.5">
            {categories.map((category) => (
              <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)} className="pill">
                {category}
              </button>
            ))}
          </div>
        )}

        {/* With an odd number of projects, the first one takes the full width. */}
        <ul className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-2">
          {visible.map((project, index) => {
            const image = getProjectImage(project);
            const wide = index === 0 && visible.length % 2 === 1;
            return (
              <li key={project.id} className={`project reveal ${wide ? "grid items-center gap-x-12 lg:col-span-2 lg:grid-cols-[1.5fr_1fr]" : ""}`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(1.5rem,3vw,2.5rem)] bg-canvas ring-1 ring-ink/8">
                  <Image
                    src={image}
                    alt={`Preview of ${project.title}`}
                    fill
                    sizes={wide ? "(max-width: 1024px) 94vw, 740px" : "(max-width: 1024px) 94vw, 600px"}
                    unoptimized={!image.startsWith("/")}
                    className="object-cover object-top transition-transform duration-700"
                  />
                </div>
                <div className="mt-6 px-1">
                  <h3 className="text-2xl font-bold leading-tight text-ink">{project.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed">{project.description}</p>
                  <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                    <span className="sr-only">Built with </span>
                    {project.technologies.join(", ")}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        Live demo<span className="sr-only"> of {project.title}</span> <ArrowOut />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                        <GitHubIcon className="size-[1.125rem]" /> Source code<span className="sr-only"> of {project.title}</span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
