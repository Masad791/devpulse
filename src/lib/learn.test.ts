import { describe, expect, it } from "vitest";
import { ENGINEERING_TITLE, blogOf, streak, weekOf, weeklyPick } from "./learn";
import type { Article } from "./types";

const NOW = Date.parse("2026-12-02T12:00:00Z"); // a Wednesday
const DAY = 86_400_000;

const post = (over: Partial<Article>): Article => ({
  id: over.url ?? "x",
  title: "",
  url: "https://example.com",
  source: "Netflix Tech Blog",
  points: 0,
  comments: 0,
  publishedAt: new Date(NOW).toISOString(),
  tags: [],
  categories: ["system-design"],
  ...over,
});

describe("weekOf", () => {
  it("starts weeks on Monday", () => {
    expect(weekOf(Date.parse("2026-11-30T00:00:00Z"))).toBe(weekOf(Date.parse("2026-12-06T23:59:59Z")));
    expect(weekOf(Date.parse("2026-11-29T23:59:59Z"))).toBe(weekOf(Date.parse("2026-11-30T00:00:00Z")) - 1);
  });
});

describe("streak", () => {
  const w = weekOf(NOW);
  it("counts weeks in a row, and this week doesn't break it yet", () => {
    expect(streak([w, w - 1, w - 2], NOW)).toBe(3);
    expect(streak([w - 1, w - 2], NOW)).toBe(2);
  });
  it("resets after a missed week", () => {
    expect(streak([w - 2, w - 3], NOW)).toBe(0);
    expect(streak([], NOW)).toBe(0);
  });
});

describe("weeklyPick", () => {
  const lastWeek = new Date(NOW - 7 * DAY).toISOString();
  it("picks last week's most-discussed post, ignoring newer ones", () => {
    const quiet = post({ url: "https://a", publishedAt: lastWeek });
    const discussed = post({ url: "https://b", publishedAt: lastWeek, related: [{ source: "Lobsters", url: "", points: 40, comments: 9 }] });
    const thisWeek = post({ url: "https://c", source: "Hacker News", points: 900, related: [{ source: "Cloudflare Blog", url: "", points: 0, comments: 0 }] });
    expect(weeklyPick([quiet, discussed, thisWeek], NOW)?.url).toBe("https://b");
  });
  it("prefers a write-up over a newer launch post when nobody discussed either", () => {
    const launch = post({ url: "https://launch", title: "Introducing Search for Agents", publishedAt: new Date(NOW - 7 * DAY).toISOString() });
    const deepDive = post({ url: "https://dns", title: "Probing DNS at Cloudflare", publishedAt: new Date(NOW - 9 * DAY).toISOString() });
    expect(weeklyPick([launch, deepDive], NOW)?.url).toBe("https://dns");
  });
  it("falls back to everything when last week had no posts", () => {
    expect(weeklyPick([post({ url: "https://only" })], NOW)?.url).toBe("https://only");
  });
});

describe("blogOf", () => {
  it("finds the blog behind a Hacker News entry", () => {
    expect(blogOf(post({ source: "Hacker News", related: [{ source: "Stripe Blog", url: "", points: 0, comments: 0 }] }))).toBe("Stripe Blog");
    expect(blogOf(post({ source: "Dev.to" }))).toBeUndefined();
  });
});

describe("ENGINEERING_TITLE", () => {
  it("keeps write-ups and drops product news", () => {
    for (const t of ["How Discord Automates ScyllaDB Clusters at Scale", "Behind the Scenes of the 3/25/26 Voice Outage", "How We Moved Discord Voice to the Edge"]) {
      expect(t).toMatch(ENGINEERING_TITLE);
    }
    for (const t of ["Black Friday Has Taken Over Discord", "Discord Patch Notes: November 9, 2026", "How the fastest-growing enterprises on Stripe scale globally"]) {
      expect(t).not.toMatch(ENGINEERING_TITLE);
    }
  });
});
