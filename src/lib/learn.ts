// The Learn section: company engineering blogs, one post a week, and a few classics to start with.
import type { Article } from "./types";

/** The four blogs Learn leads with; the others are company engineering blogs too. */
export const FEATURED = ["Cloudflare Blog", "Stripe Blog", "Discord Blog", "Netflix Tech Blog"];
const BLOGS = new Set([
  ...FEATURED,
  "Meta Engineering",
  "Dropbox Tech",
  "Pinterest Engineering",
  "Airbnb Engineering",
  "Shopify Engineering",
  "Slack Engineering", // not "GitHub Blog": it has no engineering-only feed, only the whole blog
]);
export const BLOG_COUNT = BLOGS.size;

// Stripe's and Discord's blogs are mostly product news and have no engineering-only feed, so their feeds keep
// only titles that read like an engineering write-up.
// ponytail: title keywords, so a deep dive with a plain title is missed. Upgrade if they ever tag posts by category.
export const ENGINEERING_TITLE =
  /\b(how (we|discord|stripe)|at scale|behind the scenes|moderniz\w*|migrat\w*|architecture|infrastructure|engineering|elixir|database|scylla\w*|cassandra|latency|performance|outages?|incidents?|reliab\w*|distributed|clusters?|tracing|observability|idempoten\w*)\b/i;

/** The blog a story came from, also when Hacker News posted it too and became the main entry. */
export const blogOf = (a: Article) => (BLOGS.has(a.source) ? a.source : a.related?.find((r) => BLOGS.has(r.source))?.source);

/** Points + comments everywhere it was posted: how much engineers talked about it. */
export const discussion = (a: Article) => a.points + a.comments + (a.related ?? []).reduce((n, r) => n + r.points + r.comments, 0);

/** Monday-based week number since 1970 (1 January 1970 was a Thursday). */
export const weekOf = (time: number) => Math.floor((time / 86_400_000 + 3) / 7);

// Launch posts ("Introducing Search for Agents") are product news, not a lesson; they only win if nothing else exists.
const ANNOUNCEMENT = /^(introducing|announcing|launching)\b|\bis now (available|generally available|open source)\b/i;

/**
 * One post a week, from last week's posts so the pick barely moves during the week: the most discussed,
 * else a write-up over a launch post, else one of the four featured blogs, else the newest.
 */
export function weeklyPick(posts: Article[], now: number): Article | undefined {
  const lastWeek = posts.filter((a) => weekOf(Date.parse(a.publishedAt)) === weekOf(now) - 1);
  const writeUp = (a: Article) => Number(!ANNOUNCEMENT.test(a.title));
  const featured = (a: Article) => Number(FEATURED.includes(blogOf(a) ?? ""));
  return [...(lastWeek.length ? lastWeek : posts)].sort(
    (a, b) =>
      discussion(b) - discussion(a) ||
      writeUp(b) - writeUp(a) ||
      featured(b) - featured(a) ||
      Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  )[0];
}

/** Weeks in a row with at least one post read. The current week doesn't break the streak until it's over. */
export function streak(readWeeks: number[], now: number): number {
  const read = new Set(readWeeks);
  let week = read.has(weekOf(now)) ? weekOf(now) : weekOf(now) - 1;
  let count = 0;
  while (read.has(week--)) count++;
  return count;
}

/** Start here: two well-known posts per featured blog, each teaching one idea you'll meet again. */
export const CLASSICS = [
  {
    blog: "Discord",
    title: "How Discord Stores Trillions of Messages",
    url: "https://discord.com/blog/how-discord-stores-trillions-of-messages",
    teaches: "Hot partitions, request coalescing, and moving a live database",
  },
  {
    blog: "Discord",
    title: "Why Discord is switching from Go to Rust",
    url: "https://discord.com/blog/why-discord-is-switching-from-go-to-rust",
    teaches: "How garbage-collection pauses show up as latency spikes",
  },
  {
    blog: "Stripe",
    title: "Designing robust and predictable APIs with idempotency",
    url: "https://stripe.com/blog/idempotency",
    teaches: "Idempotency keys, safe retries, and backoff with jitter",
  },
  {
    blog: "Stripe",
    title: "Online migrations at scale",
    url: "https://stripe.com/blog/online-migrations",
    teaches: "Changing a data model with zero downtime: dual writes and backfills",
  },
  {
    blog: "Cloudflare",
    title: "Details of the Cloudflare outage on July 2, 2019",
    url: "https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/",
    teaches: "Regex backtracking, staged rollouts, and how to write a postmortem",
  },
  {
    blog: "Cloudflare",
    title: "How we built rate limiting capable of scaling to millions of domains",
    url: "https://blog.cloudflare.com/counting-things-a-lot-of-different-things/",
    teaches: "Sliding-window rate limiting with approximate counters",
  },
  {
    blog: "Netflix",
    title: "The Netflix Simian Army",
    url: "https://netflixtechblog.com/the-netflix-simian-army-16e57fbab116",
    teaches: "Chaos engineering: breaking things on purpose to find weak spots",
  },
  {
    blog: "Netflix",
    title: "Zuul 2: The Netflix Journey to Asynchronous, Non-Blocking Systems",
    url: "https://netflixtechblog.com/zuul-2-the-netflix-journey-to-asynchronous-non-blocking-systems-45947377fb5c",
    teaches: "Blocking vs non-blocking I/O, and what the switch really costs",
  },
];
