import type { NextConfig } from "next";

// Once SITE_URL is a custom domain, the old address sends visitors and Google to it (308 = permanent).
const customDomain = process.env.SITE_URL && !process.env.SITE_URL.includes(".vercel.app") ? process.env.SITE_URL.replace(/\/+$/, "") : undefined;

const nextConfig: NextConfig = {
  async redirects() {
    if (!customDomain) return [];
    return [
      {
        // Not /api: the browser extension and the ingest job call it on the old address, and neither survives a cross-site redirect.
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "devpulse-five-red.vercel.app" }],
        destination: `${customDomain}/:path`,
        permanent: true,
      },
    ];
  },
  poweredByHeader: false,
  // Cheap, safe defaults on every response. No CSP yet: the pre-paint theme script is inline, and
  // nonce-based CSP would force every page to render per request (no more ISR/CDN caching).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
