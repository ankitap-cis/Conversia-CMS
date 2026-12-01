import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy/CaseStudy";
import { client } from "../../../../sanity/lib/client";
import { caseStudyQuery, caseStudySlugsQuery } from "../../../../sanity/queries/resources";

// Pre-render every published case study at build time
export async function generateStaticParams() {
  const slugs = await client.fetch(caseStudySlugsQuery, {}, { cache: "no-store" });
  return slugs.map((slug) => ({ slug }));
}

// Cached for about a minute; revalidateTag('resource') refreshes on demand.
async function getCaseStudy(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag("resource", `resource:${slug}`);
  return client.fetch(caseStudyQuery, { slug }, { cache: "no-store" });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug).catch(() => null);
  if (!caseStudy) return { title: "Page not found · Conversia AI" };
  return {
    title: caseStudy.seo?.metaTitle || `${caseStudy.customerName || caseStudy.title} Case Study · Conversia AI`,
    description: caseStudy.seo?.metaDescription || caseStudy.summary,
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug);
  if (!caseStudy) notFound();

  return <CaseStudy caseStudy={caseStudy} />;
}
