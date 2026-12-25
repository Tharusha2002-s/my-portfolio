import "dotenv/config";

const isProduction = process.env.NODE_ENV === "production";

function requireJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (secret && secret.length >= 32) return secret;

  // A guessable signing key lets anyone forge an admin session, so never start with one in production.
  if (isProduction) {
    throw new Error(
      "JWT_SECRET must be set to a random string of at least 32 characters. Generate one with: openssl rand -hex 32"
    );
  }
  return secret || "local-development-only-secret";
}

export const env = {
  isProduction,
  port: Number(process.env.PORT) || 5001,
  jwtSecret: requireJwtSecret(),
  /** Origins allowed to call the API from a browser. Accepts a comma-separated list. */
  allowedOrigins: (process.env.FRONTEND_URL || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
  /** Shared with the Next.js proxy so it can pass on the visitor's real IP address. */
  internalApiSecret: process.env.INTERNAL_API_SECRET || "",
};
