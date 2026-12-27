const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public address of the site, used for canonical links, the sitemap and social previews. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelDomain ? `https://${vercelDomain}` : "https://tharushasangeeth.live")
).replace(/\/$/, "");
