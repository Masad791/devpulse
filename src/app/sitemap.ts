import type { MetadataRoute } from "next";
import { reposHref } from "@/components/repos-view";
import { getFeed } from "@/lib/feed";
import { SITEMAP_REPO_VIEWS } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { CATEGORIES, type Category } from "@/lib/types";

// Rebuilt hourly, so new topics and fresh dates appear on their own.
export const revalidate = 3600;

const SECTIONS = ["/learn", "/digest", "/buzz", "/releases", "/trends", "/discussions", "/discussions/ask", "/discussions/debate", "/contribute"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { articles } = await getFeed();
  // Google only trusts lastmod when it is true: use the newest story's date, and leave it out where we don't know.
  const newest = (topic?: Category) => {
    const times = articles.filter((a) => !topic || a.categories.includes(topic)).map((a) => Date.parse(a.publishedAt));
    return times.length ? new Date(times.reduce((a, b) => Math.max(a, b))) : undefined;
  };
  return [
    { url: `${SITE_URL}/`, lastModified: newest() },
    ...(Object.keys(CATEGORIES) as Category[]).map((c) => ({ url: `${SITE_URL}/${c}`, lastModified: newest(c) })),
    ...[...SECTIONS, ...SITEMAP_REPO_VIEWS.map(reposHref)].map((path) => ({ url: `${SITE_URL}${path}` })),
  ];
}
