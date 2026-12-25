"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowOut, GitHubIcon } from "@/components/ui/Icons";
import TechIcon from "@/components/ui/TechIcon";
import { toStackLayers } from "@/lib/tech";
import type { Project } from "@/utils/api";

/** Screenshots for known projects that have no image set in the admin dashboard. */
function getProjectImage(project: Project): string | null {
  if (project.image?.trim()) return project.image.trim();
  const title = project.title.toLowerCase();
  if (title.includes("portfolio")) return "/projects/portfolio.jpg";
  if (title.includes("titancore")) return "/projects/titancore.jpg";
  return null;
}

/** A GitHub address with only a username is a profile, not a repository. */
function isGitHubProfile(url: string): boolean {
  try {
    return new URL(url).pathname.split("/").filter(Boolean).length < 2;
  } catch {
    return false;
  }
}

/** Stands in for a screenshot by drawing the project's own stack. */
function StackPoster({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col justify-center gap-2 bg-raised p-5 sm:gap-2.5 sm:p-10" aria-hidden="true">
      {toStackLayers(project.technologies).map((layer) => (
        <div key={layer.name} className="flex items-center justify-between gap-4 rounded-lg border border-line-strong bg-surface px-4 py-2.5 sm:py-4">
          <span className="font-semibold text-ink">{layer.name}</span>
          <span className="flex flex-wrap justify-end gap-3 text-muted">
            {layer.tech.map((tech) => (
              <TechIcon key={tech} name={tech} className="size-5" />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open live demo of ${project.title}`} className="btn btn-primary">
          Live demo <ArrowOut />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub`} className="btn btn-quiet">
          <GitHubIcon className="size-[1.125rem]" />
          {isGitHubProfile(project.github) ? "GitHub profile" : "Source code"}
        </a>
      )}
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const image = getProjectImage(project);
  const preview = (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-raised">
      {image ? (
        <Image
          src={image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(max-width: 1024px) 100vw, 700px"
          unoptimized={!image.startsWith("/")}
          className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
      ) : (
        <StackPoster project={project} />
      )}
    </div>
  );

  return (
    <article id={`project-${project.id}`} className="reveal group grid items-center gap-x-12 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
      {project.demo && image ? (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
          {preview}
        </a>
      ) : (
        preview
      )}
      <div>
        <p className="text-[0.9375rem] font-medium text-accent">{project.category}</p>
        <h3 className="mt-1.5 text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed">{project.description}</p>
        <ul aria-label="Technologies" className="mb-7 mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[0.9375rem] text-muted">
          {project.technologies.map((tech) => (
            <li key={tech} className="flex items-center gap-1.5">
              <TechIcon name={tech} />
              {tech}
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <article id={`project-${project.id}`} className="panel reveal flex flex-col items-start p-6 transition-colors hover:border-line-strong sm:p-8">
      <p className="text-[0.9375rem] font-medium text-accent">{project.category}</p>
      <h3 className="mt-1.5 text-2xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 leading-relaxed">{project.description}</p>
      <p className="mb-6 mt-4 text-[0.9375rem] text-muted">{project.technologies.join(", ")}</p>
      <div className="mt-auto">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default function Projects({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category).filter(Boolean))],
    [projects]
  );
  const visible = projects.filter((project) => category === "All" || project.category === category);
  const featured = visible.filter((project) => project.featured);
  const others = visible.filter((project) => !project.featured);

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

        <div key={category} className="mt-12 grid gap-16 lg:mt-16 lg:gap-24">
          {featured.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
          {others.length > 0 && (
            <div className={`grid gap-6 ${others.length > 1 ? "md:grid-cols-2" : ""}`}>
              {others.map((project) => (
                <CompactProject key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
