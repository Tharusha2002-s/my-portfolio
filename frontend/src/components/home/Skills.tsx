"use client";

import { useMemo, useState } from "react";
import TechIcon from "@/components/ui/TechIcon";
import { normalizeTech } from "@/lib/tech";
import type { Project, Skill } from "@/utils/api";

const key = (skill: Skill) => skill.id || skill.name;

export default function Skills({ skills, projects }: { skills: Skill[]; projects: Project[] }) {
  const [category, setCategory] = useState<string | null>(null);

  const groups = useMemo(() => {
    const byCategory = new Map<string, Skill[]>();
    for (const skill of skills) {
      const name = skill.category || "General";
      byCategory.set(name, [...(byCategory.get(name) ?? []), skill]);
    }
    return [...byCategory];
  }, [skills]);

  const usedIn = (skill: Skill) =>
    projects.filter((project) =>
      project.technologies.some((tech) => normalizeTech(tech) === normalizeTech(skill.name))
    );

  const [selected, setSelected] = useState<Skill | undefined>(
    () => skills.find((skill) => usedIn(skill).length > 0) ?? skills[0]
  );
  if (!selected) return null;
  const related = usedIn(selected);

  return (
    <section id="skills" className="section border-t border-line">
      <div className="shell">
        <h2 className="section-title">Skills</h2>
        <p className="mt-4 max-w-xl text-lg">
          Choose a skill to see which of my projects use it, or a category to focus on it.
        </p>

        <div className="mt-10 grid gap-x-16 gap-y-8 lg:mt-14 lg:grid-cols-[1.7fr_1fr]">
          <div>
            {groups.map(([name, items]) => {
              const dimmed = category !== null && category !== name;
              return (
                <div key={name} className="grid gap-x-6 gap-y-1 border-t border-line py-4 last:border-b sm:grid-cols-[9rem_1fr]">
                  <h3 className="text-[0.9375rem]">
                    <button
                      type="button"
                      aria-pressed={category === name}
                      onClick={() => setCategory(category === name ? null : name)}
                      className={`min-h-11 text-left font-medium transition-colors ${
                        category === name ? "text-accent" : "text-muted hover:text-ink"
                      }`}
                    >
                      {name}
                    </button>
                  </h3>
                  <ul className={`flex flex-wrap gap-2 transition-opacity duration-300 ${dimmed ? "opacity-35" : ""}`}>
                    {items.map((skill) => {
                      const isSelected = key(skill) === key(selected);
                      return (
                        <li key={key(skill)}>
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setSelected(skill)}
                            className={`flex min-h-11 items-center gap-2.5 rounded-[0.625rem] border px-3.5 font-medium transition-colors ${
                              isSelected
                                ? "border-accent bg-surface text-ink"
                                : "border-line text-body hover:border-line-strong hover:bg-surface hover:text-ink"
                            }`}
                          >
                            <TechIcon name={skill.name} className={`size-[1.125rem] ${isSelected ? "text-accent" : "text-muted"}`} />
                            {skill.name}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <aside aria-live="polite" className="panel sticky bottom-4 z-30 self-start p-4 pr-20 max-lg:border-line-strong max-lg:shadow-panel lg:bottom-auto lg:top-28 lg:p-8">
            <div key={key(selected)} className="chip-in">
              <TechIcon name={selected.name} className="mb-5 size-10 text-accent max-lg:hidden" />
              <p className="text-lg lg:text-2xl font-semibold tracking-tight text-ink">{selected.name}</p>
              <p className="mt-1 text-muted max-lg:hidden">{selected.category}</p>
              {related.length > 0 ? (
                <>
                  <p className="lg:mt-6">Used in</p>
                  <ul className="max-lg:flex max-lg:flex-wrap max-lg:gap-x-5 lg:mt-1">
                    {related.map((project) => (
                      <li key={project.id}>
                        <a href={`#project-${project.id}`} className="text-link inline-flex min-h-11 items-center font-medium">
                          {project.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="lg:mt-6">Not part of the projects shown here yet.</p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
