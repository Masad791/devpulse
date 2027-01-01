// Structured data (schema.org) for search engines, rendered by components/json-ld.tsx.
import { SITE_URL } from "./site";

/** Titles come from 50+ outside sites, so "<" is escaped: a title containing "</script>" must not end the tag. */
export const jsonLdText = (data: object) => JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");

/**
 * A page that lists other people's stories. Deliberately not NewsArticle: that type says "we published this article",
 * and Google's rules require marked-up content to be our own.
 */
export const collectionPage = (name: string, path: string, items: { title: string; url: string }[]) => ({
  "@type": "CollectionPage",
  name,
  url: `${SITE_URL}${path}`,
  isPartOf: { "@type": "WebSite", name: "DevPulse", url: `${SITE_URL}/` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.title, url: i.url })),
  },
});
