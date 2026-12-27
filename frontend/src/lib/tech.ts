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
