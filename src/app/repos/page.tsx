import type { Metadata } from "next";
import { ReposView } from "@/components/repos-view";
import { repoSeo } from "@/lib/seo";

export const revalidate = 3600;
export const metadata: Metadata = repoSeo("all", "week");

export default function ReposPage() {
  return <ReposView category="all" period="week" />;
}
