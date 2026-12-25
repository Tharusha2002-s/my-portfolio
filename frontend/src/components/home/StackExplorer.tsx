"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import TechIcon from "@/components/ui/TechIcon";
import { toStackLayers } from "@/lib/tech";
import type { Project } from "@/utils/api";

/** Shows how each featured project is put together, layer by layer. */
export default function StackExplorer({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => project.featured && project.technologies.length > 0);
  const options = (featured.length > 0 ? featured : projects).slice(0, 4);
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (options.length === 0) return null;

  const project = options[Math.min(selected, options.length - 1)];
  const layers = toStackLayers(project.technologies);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = options.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="stack-title" className="panel overflow-hidden">
      <div className="border-b border-line lg:flex lg:items-center lg:justify-between">
        <h2 id="stack-title" className="px-5 pt-4 text-[0.9375rem] font-semibold lg:shrink-0 lg:py-4">
          What each project runs on
        </h2>
        <div role="tablist" aria-labelledby="stack-title" onKeyDown={onKeyDown} className="flex overflow-x-auto px-2 [scrollbar-width:none]">
          {options.map((option, index) => (
            <button
              key={option.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`stack-tab-${index}`}
              aria-selected={index === selected}
              aria-controls="stack-panel"
              tabIndex={index === selected ? 0 : -1}
              onClick={() => setSelected(index)}
              className={`relative min-h-12 shrink-0 px-3 text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent after:transition-transform after:duration-300 focus-visible:-outline-offset-2 ${
                index === selected ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0 hover:text-ink"
              }`}
            >
              {option.title.split(" & ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div
        id="stack-panel"
        role="tabpanel"
        aria-labelledby={`stack-tab-${selected}`}
        className="relative px-5 py-6 sm:px-7 lg:min-h-52 lg:py-8"
      >
        <div aria-hidden="true" className="absolute inset-x-7 top-[2.7rem] hidden h-px bg-line-strong lg:block">
          <span key={project.id} className="pulse-dot absolute -top-[3px] size-[7px] -translate-x-1/2 rounded-full bg-accent" />
        </div>
        <ol key={project.id} className="grid gap-6 sm:grid-cols-2 lg:flex lg:gap-10">
          {layers.map((layer, layerIndex) => (
            <li key={layer.name} className="lg:flex-1">
              <h3 className="relative flex items-center gap-2.5 text-[0.9375rem] font-semibold lg:w-fit lg:bg-surface lg:pr-3">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                {layer.name}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 lg:mt-5 lg:flex-col">
                {layer.tech.map((tech, techIndex) => (
                  <li
                    key={tech}
                    className="chip-in flex items-center gap-2.5"
                    style={{ "--i": layerIndex * 2 + techIndex } as CSSProperties}
                  >
                    <TechIcon name={tech} className="size-[1.125rem] text-muted" />
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
