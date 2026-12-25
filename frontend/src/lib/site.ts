const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public address of the site, used for canonical links, the sitemap and social previews. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : "https://tharushasangeeth.live")
).replace(/\/$/, "");

export const SITE_DESCRIPTION =
  "Tharusha Sangeeth is a Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka who builds full-stack web applications with Next.js, Node.js and PostgreSQL.";

export const EMAIL = "tharushasangeeth034@gmail.com";
export const GITHUB_URL = "https://github.com/Tharusha2002-s";
export const LINKEDIN_URL = "https://www.linkedin.com/in/tharusha-sangeeth-3b2665306/";

/** In page order, so the navigation indicator always moves in the direction of scrolling. */
export const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
