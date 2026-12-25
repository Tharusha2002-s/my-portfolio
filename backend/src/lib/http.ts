import { Prisma } from "@prisma/client";

/** Prisma raises P2025 when an update or delete targets a row that does not exist. */
export function isNotFoundError(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025";
}

/**
 * Normalises an optional link. Returns null for blank input and undefined when the value
 * is not a web address (for example a "javascript:" URL).
 */
export function parseOptionalUrl(value: unknown, allowRelative = false): string | null | undefined {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (allowRelative && /^\/(?![/\\])/.test(trimmed)) return trimmed;
  try {
    const { protocol } = new URL(trimmed);
    return protocol === "https:" || protocol === "http:" ? trimmed : undefined;
  } catch {
    return undefined;
  }
}
