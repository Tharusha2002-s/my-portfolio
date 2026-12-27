"use client";

import { useMemo, useState } from "react";
import TechIcon from "@/components/ui/TechIcon";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { Skill } from "@/utils/api";

export default function Skills({ skills }: { skills: Skill[] }) {
  const { skillsTitle } = useSiteContent();
  const [selected, setSelected] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(skills.map((skill) => skill.category || "General"))], [skills]);
  const visible = skills.filter((skill) => selected === "All" || (skill.category || "General") === selected);

  return (
    <section id="skills" className="section">
      <div className="shell text-center">
        <h2 className="title mx-auto">{skillsTitle}</h2>
        <div role="group" aria-label="Filter skills by category" className="mt-8 flex flex-wrap justify-center gap-1.5">
          {categories.map((category) => (
            <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)} className="pill">
              {category}
            </button>
          ))}
        </div>
        <ul key={selected} className="mx-auto mt-10 flex min-h-60 max-w-5xl flex-wrap content-start justify-center gap-3 lg:min-h-48">
          {visible.map((skill) => (
            <li key={skill.id || skill.name} className="skill flex min-h-14 items-center gap-3 rounded-full bg-white px-6 text-lg font-semibold text-ink">
              <TechIcon name={skill.name} className="size-6" />
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
