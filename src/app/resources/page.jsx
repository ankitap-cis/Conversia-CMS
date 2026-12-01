import { cacheLife, cacheTag } from "next/cache";
import Resources from "@/components/Resources/Resources";
import { client } from "../../../sanity/lib/client";
import { resourcesPageQuery } from "../../../sanity/queries/resources";

const fallbackMetadata = {
  title: "Resources · Conversia AI",
  description: "Insights and customer stories about practical AI for healthcare commercial teams.",
};

// Cached for about a minute; revalidateTag('resource' | 'resourcesPage') refreshes on demand.
// 'no-store' keeps the request out of Next's separate fetch cache (see src/app/page.js).
async function getResourcesPage() {
  "use cache";
  cacheLife("minutes");
  cacheTag("resourcesPage", "resource");
  return client.fetch(resourcesPageQuery, {}, { cache: "no-store" });
}

export async function generateMetadata() {
  const seo = await getResourcesPage().then((data) => data?.page?.seo).catch(() => null);
  return {
    title: seo?.metaTitle || fallbackMetadata.title,
    description: seo?.metaDescription || fallbackMetadata.description,
  };
}

export default async function ResourcesPage() {
  let data = null;
  try {
    data = await getResourcesPage();
  } catch (error) {
    console.error("Sanity resources fetch failed:", error);
  }

  return <Resources page={data?.page} resources={data?.resources ?? []} />;
}
