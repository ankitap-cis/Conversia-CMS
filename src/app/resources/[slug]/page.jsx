import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import Article from "@/components/Resources/Article";
import { client } from "../../../../sanity/lib/client";
import { articleQuery, articleSlugsQuery } from "../../../../sanity/queries/resources";

// Pre-render every published article at build time
export async function generateStaticParams() {
  const slugs = await client.fetch(articleSlugsQuery, {}, { cache: "no-store" });
  return slugs.map((slug) => ({ slug }));
}

// Cached for about a minute; revalidateTag('resource') refreshes on demand.
async function getArticle(slug) {
  "use cache";
  cacheLife("minutes");
  cacheTag("resource", "resourcesPage", `resource:${slug}`);
  return client.fetch(articleQuery, { slug }, { cache: "no-store" });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getArticle(slug).catch(() => null);
  const article = data?.article;
  if (!article) return { title: "Page not found · Conversia AI" };
  return {
    title: article.seo?.metaTitle || `${article.title} · Conversia AI`,
    description: article.seo?.metaDescription || article.summary,
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const data = await getArticle(slug);
  if (!data?.article) notFound();

  return <Article article={data.article} latest={data.latest} cta={data.cta} />;
}
