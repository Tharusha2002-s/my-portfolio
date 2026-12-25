"use client";

import type { CSSProperties, PointerEvent } from "react";
import Image from "next/image";
import TechIcon from "@/components/ui/TechIcon";
import { toStackLayers } from "@/lib/tech";
import type { Project } from "@/utils/api";
import { pointerRatio, prefersReducedMotion } from "@/utils/pointer";

const FRAME = "overflow-hidden rounded-xl border border-line-strong bg-canvas";

/** Screenshots for known projects that have no image set in the admin dashboard. */
function getImage(project: Project): string | null {
  if (project.image?.trim()) return project.image.trim();
  const title = project.title.toLowerCase();
  if (title.includes("portfolio")) return "/projects/portfolio.jpg";
  if (title.includes("titancore")) return "/projects/titancore.jpg";
  return null;
}

function getDomain(url: string | null): string {
  try {
    return url ? new URL(url).host.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
}

function Screenshot({ project, image }: { project: Project; image: string }) {
  return (
    <div className={FRAME}>
      <div className="flex h-9 items-center gap-1.5 border-b border-line bg-raised px-3.5" aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-line-strong" />
        ))}
        <span className="ml-3 truncate text-[0.8125rem] text-muted">{getDomain(project.demo)}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(max-width: 1024px) 100vw, 680px"
          unoptimized={!image.startsWith("/")}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

const PINS = [
  { x: 168, y: 118 },
  { x: 402, y: 92 },
  { x: 318, y: 262 },
  { x: 536, y: 228 },
];

/** Illustration for RoadAware: a street map with reported hazards. */
function HazardMap() {
  return (
    <svg viewBox="0 0 640 400" aria-hidden="true" className={`block w-full ${FRAME}`}>
      <g className="stroke-line" strokeWidth="9" fill="none">
        <path d="M-10 60H650M-10 330H650M70-10V410M250-10V410M590-10V410M430-10 470 410" />
      </g>
      <path className="fill-raised" d="M88 78h144v104H88zM268 78h146l8 90H268zM88 212h144v100H88zM492 78h80v110h-72z" />
      <g className="stroke-line-strong" strokeWidth="15" strokeLinecap="round" fill="none">
        <path d="M-10 214C120 178 214 236 330 194S540 128 650 168" />
        <path d="M344-10C318 96 372 180 340 262S292 360 300 410" />
      </g>
      <path className="stroke-canvas" strokeWidth="1.5" strokeDasharray="10 10" fill="none" d="M-10 214C120 178 214 236 330 194S540 128 650 168" />
      {PINS.map((pin, index) => (
        <g key={pin.x} transform={`translate(${pin.x} ${pin.y})`}>
          <circle r="13" className="ping-pin fill-second opacity-50" style={{ "--i": index } as CSSProperties} />
          <path className="fill-second" d="M0 4C-15-14-16-22-16-28a16 16 0 1 1 32 0c0 6-1 14-16 32Z" />
          <circle cy="-28" r="6" className="fill-canvas" />
        </g>
      ))}
    </svg>
  );
}

/** Any other project without a screenshot: its own stack, drawn as layers. */
function StackLayers({ project }: { project: Project }) {
  return (
    <div className={`space-y-2.5 p-5 sm:p-8 ${FRAME}`} aria-hidden="true">
      {toStackLayers(project.technologies).map((layer) => (
        <div key={layer.name} className="flex items-center justify-between gap-4 rounded-lg border border-line bg-raised px-4 py-4 sm:py-5">
          <span className="font-semibold text-ink">{layer.name}</span>
          <span className="flex flex-wrap justify-end gap-3.5 text-tone">
            {layer.tech.map((tech) => (
              <TechIcon key={tech} name={tech} className="size-6" />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

/** The picture side of a project card. It leans gently towards the pointer. */
export default function ProjectVisual({ project }: { project: Project }) {
  const image = getImage(project);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const { x, y } = pointerRatio(event);
    event.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
    event.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
  };
  const onPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--ry");
    event.currentTarget.style.removeProperty("--rx");
  };

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="tilt">
        {image ? (
          <Screenshot project={project} image={image} />
        ) : project.title.toLowerCase().includes("roadaware") ? (
          <HazardMap />
        ) : (
          <StackLayers project={project} />
        )}
      </div>
    </div>
  );
}
