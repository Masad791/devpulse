import type { Metadata } from "next";
import { ArticleList } from "@/components/article-list";
import { ClassicsProgress, MarkRead, Streak } from "@/components/learn-progress";
import { getFeed } from "@/lib/feed";
import { count, timeAgo } from "@/lib/format";
import { BLOG_COUNT, CLASSICS, blogOf, discussion, weeklyPick } from "@/lib/learn";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Best Engineering Blog Posts to Read This Week",
  description: "One engineering deep dive a week from Cloudflare, Stripe, Discord, Netflix and other company blogs.",
};

export default async function LearnPage() {
  const feed = await getFeed();
  const now = Date.parse(feed.generatedAt);
  const posts = feed.articles.filter(blogOf).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const pick = weeklyPick(posts, now);
  const talk = pick ? discussion(pick) : 0;

  return (
    <main className="mx-auto max-w-3xl space-y-10 px-4 py-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Learn</h1>
          <p className="mt-1 max-w-xl text-sm text-muted">
            How Cloudflare, Stripe, Discord, Netflix and other teams solved real problems at scale, written by the engineers who did it. One
            post a week is enough.
          </p>
        </div>
        <Streak now={now} />
      </div>

      {pick && (
        <section aria-labelledby="pick" className="rounded-xl border border-line bg-surface p-5">
          <h2 id="pick" className="text-xs font-semibold uppercase tracking-wide text-accent">
            This week&apos;s read
          </h2>
          <a
            href={pick.url}
            target="_blank"
            rel="noopener noreferrer"
            data-track={pick.id}
            className="mt-2 block text-lg font-semibold leading-snug hover:text-accent"
          >
            {pick.title}
          </a>
          <p className="mt-1 text-sm text-muted">
            {blogOf(pick)} · {timeAgo(pick.publishedAt, now)}
            {talk > 0 && ` · ${count(talk)} points and comments`}
          </p>
          <p className="mt-1 text-xs text-muted">Picked from last week&apos;s posts: the most discussed one, otherwise a write-up over a launch post.</p>
          <div className="mt-4">
            <MarkRead url={pick.url} />
          </div>
        </section>
      )}

      <section aria-labelledby="classics">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <div>
            <h2 id="classics" className="font-semibold">
              Start here
            </h2>
            <p className="mt-0.5 text-xs text-muted">Eight classics. Each one teaches an idea you&apos;ll meet again.</p>
          </div>
          <ClassicsProgress urls={CLASSICS.map((c) => c.url)} />
        </div>
        <ol className="divide-y divide-line">
          {CLASSICS.map((c) => (
            <li key={c.url} className="flex items-start justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="text-xs text-muted">{c.blog}</p>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-medium leading-snug hover:text-accent">
                  {c.title}
                </a>
                <p className="mt-0.5 text-sm text-muted">{c.teaches}</p>
              </div>
              <MarkRead url={c.url} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="latest">
        <h2 id="latest" className="font-semibold">
          Latest from engineering blogs
        </h2>
        <p className="mt-0.5 text-xs text-muted">The last 30 days from {BLOG_COUNT} company blogs. Product announcements from Stripe and Discord are left out.</p>
        {posts.length ? (
          <ArticleList articles={posts.slice(0, 20)} now={now} />
        ) : (
          <p className="py-12 text-center text-sm text-muted">No new posts right now. The classics above are always here.</p>
        )}
      </section>
    </main>
  );
}
