import Home from '@/components/HomePage/Home';
import { sanityClient } from '../../sanity/client';
import { homePageQuery } from '../../sanity/queries/homePage';

export const metadata = {
  title: "Conversia AI · Commercial AI for MedTech and Life Sciences",
  description: "Turn company intelligence into practical AI workflows that help healthcare commercial teams prepare, practice, and perform.",
};

// export const dynamic = 'force-dynamic'; // always fetch fresh while developing

export default async function Page() {
  let homeData = null;
  console.log("🚀 ~ Page ~ homeData:", homeData)

  try {
    homeData = await sanityClient.fetch(homePageQuery, {}, { next: { revalidate: 60 } });
    console.log("🚀 ~ Page ~ homeData:", homeData)
  } catch (error) {
    console.error('Sanity homepage fetch failed:', error);
  }

  return <Home data={homeData} />;
}