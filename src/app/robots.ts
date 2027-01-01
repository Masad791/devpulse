import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // /contribute?...: endless filter combinations, and each one spends our small GitHub search quota.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/contribute?"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
