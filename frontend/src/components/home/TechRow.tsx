import TechIcon from "@/components/ui/TechIcon";
import { normalizeTech } from "@/lib/tech";
import type { Skill } from "@/utils/api";

const FEATURED = ["next", "react", "typescript", "node", "postgresql", "docker"];

/** White strip under the hero with the main technologies, taken from the saved skills. */
export default function TechRow({ skills }: { skills: Skill[] }) {
  const featured = FEATURED.flatMap((key) => skills.find((skill) => normalizeTech(skill.name) === key) ?? []);
  if (!featured.length) return null;

  return (
    <div className="panel relative -mt-(--radius-panel) rounded-t-none! pt-(--radius-panel)">
      <ul aria-label="Main technologies" className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-12 sm:grid-cols-3 lg:flex lg:justify-between lg:py-16">
        {featured.map((skill) => (
          <li key={skill.id || skill.name} className="reveal flex items-center justify-center gap-2.5 text-xl font-bold tracking-tight text-ink lg:text-2xl">
            <TechIcon name={skill.name} className="size-7" />
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
