"use client";

import { streak } from "@/lib/learn";
import { toggleLearned, useLearned } from "@/lib/use-learned";

export function MarkRead({ url }: { url: string }) {
  const learned = useLearned();
  const on = learned !== null && url in learned;
  return (
    <button
      type="button"
      onClick={() => toggleLearned(url)}
      aria-pressed={on}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs ${
        on ? "border-accent bg-accent text-bg" : "border-line text-muted hover:border-accent hover:text-accent"
      }`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {on ? "Read" : "Mark as read"}
    </button>
  );
}

/** `now` comes from the server render, so the server and the browser agree on which week it is. */
export function Streak({ now }: { now: number }) {
  const learned = useLearned();
  if (learned === null) return null;
  const weeks = streak(Object.values(learned), now);
  return (
    <p className="text-sm text-muted">
      {weeks > 0 ? (
        <>
          <span className="font-semibold text-accent">{weeks}</span> {weeks === 1 ? "week" : "weeks"} in a row
        </>
      ) : (
        "Read one post this week to start a streak"
      )}
    </p>
  );
}

export function ClassicsProgress({ urls }: { urls: string[] }) {
  const learned = useLearned();
  if (learned === null) return null;
  const read = urls.filter((u) => u in learned).length;
  return (
    <span className="shrink-0 whitespace-nowrap font-mono text-xs text-muted">
      {read}/{urls.length} read
    </span>
  );
}
