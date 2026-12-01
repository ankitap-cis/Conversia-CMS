import { cacheLife, cacheTag } from 'next/cache';
import Home from '@/components/HomePage/Home';
import { client } from '../../sanity/lib/client';
import { homePageQuery } from '../../sanity/queries/homePage';

const fallbackMetadata = {
  title: "Conversia AI · Commercial AI for MedTech and Life Sciences",
  description: "Turn company intelligence into practical AI workflows that help healthcare commercial teams prepare, practice, and perform.",
};

// Cached with Cache Components: served from cache, refreshed in the background
// about once a minute. revalidateTag('homePage') can refresh it on demand.
async function getHomePage() {
  'use cache';
  cacheLife('minutes');
  cacheTag('homePage');
  // 'no-store': this function is already cached by 'use cache'. Without it the
  // request also lands in Next's separate fetch cache (15 min, survives deploys),
  // so Studio edits would show up much later than cacheLife says.
  return client.fetch(homePageQuery, {}, { cache: 'no-store' });
}

export async function generateMetadata() {
  const seo = await getHomePage().then((data) => data?.seo).catch(() => null);
  return {
    title: seo?.metaTitle || fallbackMetadata.title,
    description: seo?.metaDescription || fallbackMetadata.description,
  };
}

export default async function Page() {
  let homeData = null;
  try {
    homeData = await getHomePage();
  } catch (error) {
    // Render the rest of the homepage even if Sanity is unreachable
    console.error('Sanity homepage fetch failed:', error);
  }

  return <Home data={homeData} />;
}
