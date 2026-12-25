/** Reduces "Next.js 16", "Express.js REST API" or "Prisma ORM" to a comparable key. */
export function normalizeTech(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.js\b/g, "")
    .replace(/\b(orm|maps|rest api|authentication|auth)\b/g, "")
    .replace(/\s\d+(\.\d+)*\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const LAYERS = [
  { name: "Interface", tech: ["next", "react", "vite", "typescript", "javascript", "tailwind css", "leaflet", "recharts"] },
  { name: "Server", tech: ["node", "express", "jwt"] },
  { name: "Data", tech: ["postgresql", "mongodb", "mysql", "prisma"] },
  { name: "Delivery", tech: ["docker", "hetzner cloud", "github actions", "vercel"] },
];

export interface StackLayer {
  name: string;
  tech: string[];
}

/** Sorts a project's technologies into the layers a request passes through. */
export function toStackLayers(technologies: string[]): StackLayer[] {
  const known = new Set(LAYERS.flatMap((layer) => layer.tech));
  const layers = LAYERS.map((layer) => ({
    name: layer.name,
    tech: technologies.filter((tech) => layer.tech.includes(normalizeTech(tech))),
  }));
  const other = technologies.filter((tech) => !known.has(normalizeTech(tech)));
  return [...layers, { name: "Also", tech: other }].filter((layer) => layer.tech.length > 0);
}
