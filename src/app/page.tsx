

import { getHeroSliderData, getHomePageData, getScheduleData, getTeamData, getGalleryData, getPosts } from '@/lib/data';
import HeroSlider from '@/components/HeroSlider';
import HomePageClient from '@/components/HomePageClient';


export default async function Home() {
  const heroSliderData = await getHeroSliderData();
  const homePageData = await getHomePageData();
  const scheduleData = await getScheduleData();
  const teamData = await getTeamData();
  const galleryData = await getGalleryData();
  const posts = await getPosts();

  return (
    <>
      <HeroSlider slides={heroSliderData} />
      <div className="container mx-auto max-w-6xl p-4 space-y-12 md:space-y-16">
        <HomePageClient
            homePageData={homePageData}
            scheduleData={scheduleData}
            teamData={teamData}
            galleryData={{ title: "Radio Bushra Galleries", galleryImages: galleryData }}
            posts={posts}
        />
      </div>
    </>
  );
}
