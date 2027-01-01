// Absolute site URL for RSS, share images, canonical tags and the sitemap. Set SITE_URL once there is a custom domain
// (next.config.ts then also redirects the old vercel.app address); until then Vercel's own variable is used.
const raw =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const SITE_URL = raw.replace(/\/+$/, "");
