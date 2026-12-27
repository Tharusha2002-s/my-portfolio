import { revalidatePath } from "next/cache";
import type { NextRequest } from "next/server";
import { getBackendUrl } from "@/lib/backend";

/**
 * Forwards /api/* to the Express backend, so the browser only ever talks to this origin
 * and the backend address stays private.
 */
export const maxDuration = 30;

const RESOURCES = new Set(["health", "auth", "projects", "contact", "skills", "stats", "content"]);
/** Saving one of these changes the public pages. */
const PAGE_CONTENT = new Set(["projects", "skills", "content"]);
const MAX_BODY_BYTES = 100 * 1024;

const fail = (status: number, error: string) => Response.json({ success: false, error }, { status });

async function forward(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  if (!RESOURCES.has(path[0]) || path.some((part) => part === "." || part === "..")) {
    return fail(404, "Not found.");
  }

  const target = new URL(
    `${getBackendUrl()}/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`
  );
  if (target.host === request.headers.get("host")) {
    console.error("[API proxy]: BACKEND_INTERNAL_URL points at this site. Set it to the Express backend.");
    return fail(502, "The API is not configured correctly.");
  }

  const headers = new Headers({ Accept: "application/json" });
  for (const name of ["content-type", "authorization"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  // Lets the backend rate-limit each visitor instead of this server's own address.
  const clientIp =
    request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (clientIp && process.env.INTERNAL_API_SECRET) {
    headers.set("x-client-ip", clientIp);
    headers.set("x-internal-secret", process.env.INTERNAL_API_SECRET);
  }

  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return fail(413, "Request body is too large.");
  }

  try {
    const hasBody = request.method !== "GET" && request.method !== "HEAD";
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(25_000),
    });

    // Edits made in the admin area show up on the next visit instead of after the cache expires.
    if (request.method !== "GET" && response.ok && PAGE_CONTENT.has(path[0])) revalidatePath("/", "layout");

    const responseHeaders = new Headers({
      "Content-Type": response.headers.get("content-type") ?? "application/json",
      "Cache-Control": "no-store",
    });
    const retryAfter = response.headers.get("retry-after");
    if (retryAfter) responseHeaders.set("Retry-After", retryAfter);
    return new Response(await response.arrayBuffer(), { status: response.status, headers: responseHeaders });
  } catch (error) {
    console.error(`[API proxy]: ${request.method} ${target.pathname} failed.`, error);
    return fail(502, "The server could not be reached. Please try again in a moment.");
  }
}

export { forward as GET, forward as POST, forward as PUT, forward as PATCH, forward as DELETE };
