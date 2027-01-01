import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { parseRepoPath, reposHref, ReposView } from "@/components/repos-view";
import { NOINDEX, repoSeo } from "@/lib/seo";

export const revalidate = 3600;

// Nothing prebuilt: each filter combination renders on its first visit, then is cached for an hour.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps<"/repos/[...filters]">): Promise<Metadata> {
  const filters = parseRepoPath((await params).filters);
  if (!filters) return {};
  return {
    ...repoSeo(filters.category, filters.period, filters.language),
    alternates: { canonical: reposHref(filters) }, // /repos/all/week and /repos/mcp are other spellings of the same page
    robots: filters.language ? NOINDEX : undefined,
  };
}

export default async function FilteredReposPage({ params }: PageProps<"/repos/[...filters]">) {
  const filters = parseRepoPath((await params).filters);
  if (!filters) notFound();
  return <ReposView {...filters} />;
}
