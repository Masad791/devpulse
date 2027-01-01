import { FeedView } from "@/components/feed-view";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL } from "@/lib/site";

// ISR: static HTML served from the CDN, rebuilt in the background at most every 5 min.
export const revalidate = 300;

export default function Home() {
  return (
    <>
      {/* Tells Google to show "DevPulse" as the site name instead of the domain. */}
      <JsonLd data={{ "@type": "WebSite", name: "DevPulse", url: `${SITE_URL}/` }} />
      <FeedView page={1} />
    </>
  );
}
