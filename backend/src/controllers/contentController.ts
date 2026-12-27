import { Request, Response } from "express";
import prisma from "../lib/prisma";
import { parseOptionalUrl } from "../lib/http";

const LINKS: Record<string, string> = { linkedin: "linkedin.com", github: "github.com" };
const EMAIL_REGEX = /^[^\s@"'<>?&]+@[^\s@"'<>?&]+\.[^\s@"'<>?&]+$/;
const MAX_LENGTH = 2000;

/** Every text the site can load. The original wording lives in the frontend (src/lib/content.ts). */
const KEYS = new Set([
  "email", "linkedin", "github",
  "heroTitle", "heroText", "heroButton",
  "servicesTitle",
  ...[1, 2, 3, 4].flatMap((n) => [`service${n}Title`, `service${n}Text`]),
  "projectsTitle",
  "aboutTitle", "aboutText", "factEducation", "factFocus", "factLocation", "factStatus",
  "skillsTitle",
  "contactTitle", "contactText",
  "resumeHeadline", "resumeLocation", "resumeSummary", "resumeDegree", "resumeSchool", "resumeCoursework",
  "seoDescription",
]);

const loadContent = async (): Promise<Record<string, string>> => {
  const rows = await prisma.siteConfig.findMany({ where: { key: { in: [...KEYS] } } });
  return Object.fromEntries(rows.map(({ key, value }) => [key, value]));
};

/** Returns a message when the value cannot be saved. */
function findProblem(key: string, value: unknown): string | null {
  if (!KEYS.has(key)) return `Unknown field: ${key.slice(0, 40)}.`;
  if (typeof value !== "string") return "Every field must be text.";
  const text = value.trim();
  if (text.length > MAX_LENGTH) return `Each text can have at most ${MAX_LENGTH} characters.`;
  if (!text) return null;
  if (key === "email" && !EMAIL_REGEX.test(text)) return "Enter a valid email address.";
  const host = LINKS[key];
  if (host) {
    const url = parseOptionalUrl(text);
    const hostname = url ? new URL(url).hostname : "";
    if (!url?.startsWith("https://") || (hostname !== host && !hostname.endsWith(`.${host}`))) {
      return `Enter a full link that starts with https:// and belongs to ${host}.`;
    }
  }
  return null;
}

export const getContent = async (req: Request, res: Response): Promise<void> => {
  try {
    res.status(200).json({ success: true, data: await loadContent() });
  } catch (error) {
    console.error("[Get Content Error]:", error);
    res.status(500).json({ success: false, error: "Failed to load the site content." });
  }
};

/** Saves the fields that were sent. An empty field goes back to the original wording. */
export const updateContent = async (req: Request, res: Response): Promise<void> => {
  try {
    const values: unknown = req.body?.values;
    if (!values || typeof values !== "object" || Array.isArray(values)) {
      res.status(400).json({ success: false, error: "No content was sent." });
      return;
    }
    const entries = Object.entries(values);
    for (const [key, value] of entries) {
      const problem = findProblem(key, value);
      if (problem) {
        res.status(400).json({ success: false, error: problem });
        return;
      }
    }

    await prisma.$transaction(
      (entries as [string, string][]).map(([key, raw]) => {
        const value = raw.trim();
        return value
          ? prisma.siteConfig.upsert({ where: { key }, create: { key, value }, update: { value } })
          : prisma.siteConfig.deleteMany({ where: { key } });
      })
    );
    res.status(200).json({ success: true, data: await loadContent() });
  } catch (error) {
    console.error("[Update Content Error]:", error);
    res.status(500).json({ success: false, error: "Failed to save the site content." });
  }
};
