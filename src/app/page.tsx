import AboutSection from '@/components/AboutSection';
import HeroSlider from '@/components/HeroSlider';
import { getHeroSliderData, getHomePageData, getScheduleData, getTeamData, getGalleryData, getPosts } from '@/lib/data';
import dynamic from 'next/dynamic';

const RadioSchedule = dynamic(() => import('@/components/RadioSchedule'));
const TeamSection = dynamic(() => import('@/components/TeamSection'));
const RadioGallery = dynamic(() => import('@/components/RadioGallery'));
const PostCarousel = dynamic(() => import('@/components/PostCarousel'));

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
      <div className="container mx-auto max-w-6xl p-4 space-y-0">
        <AboutSection homePageData={homePageData} />
        <RadioSchedule scheduleData={scheduleData} />
        <TeamSection teamMembers={teamData} />
        <RadioGallery galleryData={{ title: "Radio Bushra Galleries", galleryImages: galleryData }} />
        <PostCarousel posts={posts} />
      </div>
    </>
  );
}
