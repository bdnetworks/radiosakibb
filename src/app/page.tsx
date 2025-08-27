

import { getHeroSliderData, getHomePageData, getScheduleData, getTeamData, getGalleryData, getPosts } from '@/lib/data';
import HeroSlider from '@/components/HeroSlider';
import HomePageClient from '@/components/HomePageClient';
import AboutSection from '@/components/AboutSection';
import RadioGallery from '@/components/RadioGallery';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

const AboutSectionSkeleton = () => (
    <section className="py-12 md:py-16">
        <div className="container mx-auto max-w-6xl p-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <Skeleton className="relative h-80 w-full rounded-lg lg:col-span-1" />
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="md:col-span-1 space-y-4">
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-5/6" />
                        <Skeleton className="h-12 w-32 mt-4" />
                    </div>
                    <div className="md:col-span-1 space-y-6">
                        {Array(3).fill(0).map((_, index) => (
                             <div key={index} className="flex items-start gap-4">
                                <Skeleton className="h-10 w-10 rounded-full" />
                                <div className='w-full space-y-2'>
                                    <Skeleton className="h-5 w-3/4" />
                                    <Skeleton className="h-4 w-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const GallerySkeleton = () => (
    <section className="py-6">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="inline-block w-20 h-1 mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 md:auto-rows-[200px] gap-4">
            <Skeleton className="rounded-lg aspect-square md:col-span-2 md:row-span-2" />
            <Skeleton className="rounded-lg aspect-square md:aspect-auto" />
            <Skeleton className="rounded-lg aspect-square md:aspect-auto" />
            <Skeleton className="rounded-lg aspect-square md:aspect-auto" />
            <Skeleton className="rounded-lg aspect-square md:aspect-auto" />
        </div>
    </section>
);

const DynamicAboutSection = dynamic(() => import('@/components/AboutSection'), { loading: () => <AboutSectionSkeleton /> });
const DynamicRadioGallery = dynamic(() => import('@/components/RadioGallery'), { loading: () => <GallerySkeleton /> });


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
        <DynamicAboutSection homePageData={homePageData} />
        <DynamicRadioGallery galleryData={{ title: "Radio Bushra Galleries", galleryImages: galleryData }} />
        <HomePageClient
            scheduleData={scheduleData}
            teamData={teamData}
            posts={posts}
        />
      </div>
    </>
  );
}
