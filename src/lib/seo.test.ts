import { describe, expect, it } from "vitest";
import { collectionPage, jsonLdText } from "./json-ld";
import { repoSeo, TOPIC_SEO } from "./seo";
import { REPO_CATEGORIES, REPO_PERIODS, type RepoCategory, type RepoPeriod } from "./sources/github";

const repoViews = (Object.keys(REPO_CATEGORIES) as RepoCategory[]).flatMap((c) => (Object.keys(REPO_PERIODS) as RepoPeriod[]).map((p) => repoSeo(c, p)));
const all = [...Object.values(TOPIC_SEO), ...repoViews];

describe("search titles and descriptions", () => {
  it("are unique", () => {
    expect(new Set(all.map((s) => s.title)).size).toBe(all.length);
    expect(new Set(all.map((s) => s.description)).size).toBe(all.length);
  });
  it("fit in a search result", () => {
    for (const s of all) {
      expect(s.title.length, s.title).toBeLessThanOrEqual(60);
      expect(s.description.length, s.description).toBeLessThanOrEqual(160);
    }
  });
});

describe("JSON-LD", () => {
  it("can't be broken out of by a hostile story title", () => {
    const text = jsonLdText(collectionPage("AI", "/ai", [{ title: "</script><script>alert(1)</script>", url: "https://x.com" }]));
    expect(text).not.toContain("<");
    expect(JSON.parse(text).mainEntity.itemListElement[0].name).toContain("</script>");
  });
});
