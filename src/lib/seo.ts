// Search titles and descriptions per topic. Pages keep their short headings; these are written for people scanning results.
import type { Metadata } from "next";
import { REPO_CATEGORIES, type RepoCategory, type RepoPeriod } from "./sources/github";
import type { Category } from "./types";

/** Keep it out of search results, but let crawlers follow its links. Never also block the page in robots.txt: a blocked page can't show its noindex. */
export const NOINDEX: Metadata["robots"] = { index: false, follow: true };

export const TOPIC_SEO: Record<Category, { title: string; description: string }> = {
  ai: {
    title: "AI News for Developers: Models, Agents & Tools",
    description: "New models, AI agents, coding tools and papers that matter to developers, ranked from Hacker News, OpenAI, Hugging Face and 50 more sources.",
  },
  skills: {
    title: "Agent Skills: Trending Claude & Codex Skills, Plus News",
    description: "Trending agent skills for Claude Code and Codex, new skill repos on GitHub, and the latest news about skills, including security warnings.",
  },
  "system-design": {
    title: "System Design News & Engineering Blog Posts",
    description: "New architecture and scaling write-ups from Cloudflare, Netflix, Meta, Stripe, AWS and other engineering blogs, in one ranked list.",
  },
  devops: {
    title: "DevOps News: Kubernetes, Docker & Observability",
    description: "The latest DevOps news: Kubernetes releases, Docker, Terraform, CI/CD, observability and outage postmortems, ranked and deduplicated.",
  },
  cloud: {
    title: "Cloud News for Developers: AWS, Google Cloud & Cloudflare",
    description: "New services, releases and lessons from AWS, Google Cloud, Azure, Cloudflare and serverless teams, collected for developers.",
  },
  web: {
    title: "Web Development News: JavaScript, React & CSS",
    description: "Frontend and web platform news: JavaScript, TypeScript, React, Node.js, CSS and browser releases from official blogs and the community.",
  },
  data: {
    title: "Database News: Postgres, SQLite, DuckDB & More",
    description: "Database and data engineering news: PostgreSQL, SQLite, DuckDB, Redis and Kafka posts from Planet PostgreSQL, Hacker News and engineering blogs.",
  },
  security: {
    title: "Security News for Developers: CVEs & Supply Chain Attacks",
    description: "Vulnerabilities, supply chain attacks and breaches developers should know about today, from Krebs, The Hacker News, Troy Hunt and more.",
  },
  languages: {
    title: "Programming Language News: Rust, Go, Python & TypeScript",
    description: "Releases and deep dives for Rust, Go, Python, TypeScript, Kotlin, Zig and other languages, straight from their official blogs and the community.",
  },
  mobile: {
    title: "Mobile Development News: Android, iOS & Flutter",
    description: "Android, iOS, Flutter and React Native news for app developers, from official blogs, Hacker News and Dev.to.",
  },
  "open-source": {
    title: "Open Source News: Projects, Licenses & Releases",
    description: "New open source projects, license changes and maintainer stories from LWN, the GitHub Blog, Hacker News and Lobsters.",
  },
  career: {
    title: "Software Engineering Career News & Advice",
    description: "Hiring, interviews, layoffs and engineering leadership: what experienced engineers are writing about software careers this week.",
  },
  engineering: {
    title: "Software Engineering News & Best Practices",
    description: "Testing, code review, performance, API design and technical debt: new writing from Martin Fowler, Kent Beck, Julia Evans and others.",
  },
};

const REPO_NOUN: Record<RepoCategory, string> = {
  all: "GitHub Repos",
  skills: "AI Skills on GitHub",
  claude: "Claude Code Repos",
  "ai-agents": "AI Agent Repos",
  mcp: "MCP Servers on GitHub",
  llm: "LLM App Repos",
  "self-hosted": "Self-Hosted Apps on GitHub",
  devtools: "Developer Tools on GitHub",
  devops: "DevOps Repos",
  web: "Frontend Repos",
  learn: "Learning Repos & Awesome Lists",
};

const PERIOD_TEXT: Record<RepoPeriod, [suffix: string, sentence: string]> = {
  week: [" This Week", "created in the last 7 days and ranked by stars"],
  month: [" This Month", "created in the last 30 days and ranked by stars"],
  active: [": Most Popular Now", "the most-starred projects pushed in the last 7 days"],
};

/** /repos/mcp/week -> "Trending MCP Servers on GitHub This Week" */
export function repoSeo(category: RepoCategory, period: RepoPeriod, language?: string) {
  const title = `Trending ${language ? `${language} ` : ""}${REPO_NOUN[category]}${PERIOD_TEXT[period][0]}`;
  return {
    title,
    description: `${REPO_CATEGORIES[category].label} on GitHub${language ? ` written in ${language}` : ""}: ${PERIOD_TEXT[period][1]}, with language, forks and open issues. Updated hourly.`,
  };
}

/**
 * The repo views we ask search engines to crawl. Not all 33: each view is 1-3 GitHub searches, and without a
 * GITHUB_TOKEN we only get 10 a minute, so a crawler sent to every view would be served errors.
 */
export const SITEMAP_REPO_VIEWS: { category: RepoCategory; period: RepoPeriod }[] = [
  ...(Object.keys(REPO_CATEGORIES) as RepoCategory[]).map((category) => ({ category, period: "week" as const })),
  { category: "all", period: "month" },
];
