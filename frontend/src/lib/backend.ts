import "server-only";
import { withDefaults, type SiteContent } from "@/lib/content";
import { FALLBACK_PROJECTS, FALLBACK_SKILLS, type Project, type Skill } from "@/utils/api";

/** Where the Next.js server reaches the Express API, including the /api suffix. */
export function getBackendUrl(): string {
  const publicUrl = process.env.NEXT_PUBLIC_API_URL;
  const url =
    process.env.BACKEND_INTERNAL_URL ||
    (publicUrl?.startsWith("http") ? publicUrl : "") ||
    "http://localhost:5001/api";
  return url.replace(/\/$/, "");
}

const REVALIDATE_SECONDS = 60;

async function fetchData<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${getBackendUrl()}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`API responded with ${response.status}`);
    const { data } = (await response.json()) as { data?: T };
    return data ?? fallback;
  } catch (error) {
    // While revalidating a live page, throwing makes Next.js keep serving the last good version.
    // During a build or in development there is no earlier version, so use the bundled content.
    const isBuild = process.env.NEXT_PHASE === "phase-production-build";
    if (process.env.NODE_ENV === "production" && !isBuild) throw error;
    console.warn(`[Content]: could not load ${path}, using bundled content.`, String(error));
    return fallback;
  }
}

async function fetchList<T>(path: string, fallback: T[]): Promise<T[]> {
  const list = await fetchData(path, fallback);
  return list.length ? list : fallback;
}

export const getProjects = () => fetchList<Project>("/projects", FALLBACK_PROJECTS);
export const getSkills = () => fetchList<Skill>("/skills", FALLBACK_SKILLS);
export const getContent = async () => withDefaults(await fetchData<Partial<SiteContent>>("/content", {}));
