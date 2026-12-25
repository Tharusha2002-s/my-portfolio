"use client";

import { useMemo, useState } from "react";
import type { Skill } from "@/utils/api";

export default function Skills({ skills }: { skills: Skill[] }) {
  const [selected, setSelected] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(skills.map((skill) => skill.category || "General"))], [skills]);
  const visible = skills.filter((skill) => selected === "All" || (skill.category || "General") === selected);

  return (
    <section id="skills" className="section">
      <div className="shell">
        <h2 className="title">Skills</h2>
        <div role="group" aria-label="Filter skills by category" className="mt-8 flex flex-wrap gap-x-6 lg:mt-12">
          {categories.map((category) => (
            <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)} className="filter">
              {category}
            </button>
          ))}
        </div>
        <ul key={selected} className="mt-6 flex min-h-40 flex-wrap content-start gap-x-8 gap-y-2 sm:gap-x-12 lg:min-h-64">
          {visible.map((skill) => (
            <li key={skill.id || skill.name} className="skill text-3xl font-light tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-tight">
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
