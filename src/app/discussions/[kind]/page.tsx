import type { Metadata } from "next";
import { DiscussionsView } from "@/components/discussions-view";

export const revalidate = 300;
export const dynamicParams = false; // only /discussions/ask and /discussions/debate exist

export function generateStaticParams() {
  return [{ kind: "ask" }, { kind: "debate" }];
}

export async function generateMetadata({ params }: PageProps<"/discussions/[kind]">): Promise<Metadata> {
  const { kind } = await params;
  return kind === "ask"
    ? { title: "Ask HN & Developer Advice Threads", description: "Questions developers are asking right now on Ask HN, Lobsters and Dev.to, ranked by how many people are answering." }
    : { title: "Hot Developer Debates Right Now", description: "The most argued-about threads on Hacker News, Lobsters and Dev.to today, ranked by comment volume and freshness." };
}

export default async function DiscussionsKindPage({ params }: PageProps<"/discussions/[kind]">) {
  const { kind } = await params;
  return <DiscussionsView active={kind as "ask" | "debate"} />;
}
