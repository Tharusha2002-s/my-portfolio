"use client";

import { Fragment, useMemo, useState, type CSSProperties } from "react";
import ProjectVisual from "./ProjectVisual";
import { ArrowOut, GitHubIcon } from "@/components/ui/Icons";
import TechIcon from "@/components/ui/TechIcon";
import type { Project } from "@/utils/api";

/** A GitHub address with only a username is a profile, not a repository. */
function isGitHubProfile(url: string): boolean {
  try {
    return new URL(url).pathname.split("/").filter(Boolean).length < 2;
  } catch {
    return false;
  }
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      data-tone={index % 2 ? "second" : "accent"}
      style={{ "--i": index } as CSSProperties}
      className="project-card grid items-center gap-x-12 gap-y-7 p-5 sm:p-8 lg:min-h-[32rem] lg:grid-cols-[1fr_1.35fr] lg:p-11"
    >
      <div className="max-lg:order-last">
        <p className="text-tone text-[0.9375rem] font-medium">{project.category}</p>
        <h3 className="mt-2 text-[clamp(1.75rem,3.2vw,2.625rem)] font-semibold leading-[1.1] tracking-tight">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed">{project.description}</p>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="flex min-h-8 items-center gap-1.5 rounded-lg bg-raised px-2.5 text-sm text-ink">
              <TechIcon name={tech} className="size-3.5 text-tone" />
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.title}`} className="btn btn-primary">
              Live demo <ArrowOut />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isGitHubProfile(project.github) ? "GitHub profile" : `Source code of ${project.title}`}
              className="btn btn-quiet"
            >
              <GitHubIcon className="size-[1.125rem]" />
              {isGitHubProfile(project.github) ? "GitHub profile" : "Source code"}
            </a>
          )}
        </div>
      </div>
      <ProjectVisual project={project} />
    </article>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))],
    [projects]
  );
  const visible = projects
    .filter((project) => category === "All" || project.category === category)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <section id="projects" className="section border-t border-line">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="section-title">Selected projects</h2>
          {categories.length > 2 && (
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {categories.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                  className={`min-h-11 rounded-[0.625rem] border px-4 text-[0.9375rem] font-medium transition-colors ${
                    category === name
                      ? "border-ink bg-ink text-canvas"
                      : "border-line-strong hover:border-ink hover:text-ink"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div key={category} className="project-stack mt-10 lg:mt-14">
          {visible.map((project, index) => (
            <Fragment key={project.id}>
              {/* The link target sits outside the card, whose own position changes while it is pinned. */}
              <div id={`project-${project.id}`} className={index > 0 ? "h-6 lg:h-10" : ""} />
              <ProjectCard project={project} index={index} />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
