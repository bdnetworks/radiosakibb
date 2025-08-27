'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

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

const RadioScheduleSkeleton = () => (
    <section className="py-6">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="inline-block w-20 h-1 mt-2 rounded-full" />
        </div>
        <div className="w-full">
            <div className="grid w-full grid-cols-3 sm:grid-cols-4 md:grid-cols-7 mb-8 h-10 bg-muted rounded-md p-1">
                {Array(7).fill(0).map((_, i) => (
                    <Skeleton key={i} className="h-full w-full" />
                ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array(4).fill(0).map((_, index) => (
                    <Skeleton key={index} className="aspect-[4/3.5] w-full rounded-xl" />
                ))}
            </div>
        </div>
    </section>
);

const TeamSectionSkeleton = () => (
    <section className="py-6">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-72 mx-auto" />
            <Skeleton className="inline-block w-20 h-1 mt-2 rounded-full" />
        </div>
        <div className="w-full px-12">
            <div className="flex -ml-2">
                {Array(4).fill(0).map((_, index) => (
                    <div key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4 pl-2">
                         <div className="p-1 text-center group">
                            <Skeleton className="relative mx-auto h-48 w-48 sm:h-60 sm:w-60 mb-4 rounded-lg" />
                            <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
                            <Skeleton className="h-4 w-1/2 mx-auto" />
                        </div>
                    </div>
                ))}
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

const PostCarouselSkeleton = () => (
    <section className="py-6">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-56 mx-auto" />
        </div>
        <div className="w-full px-12">
            <div className="flex -ml-4">
                {Array(3).fill(0).map((_, index) => (
                    <div key={index} className="basis-1/2 lg:basis-1/3 pl-4">
                        <div className="p-1">
                            <div className="space-y-3">
                                <Skeleton className="h-40 rounded-lg" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const DynamicAboutSection = dynamic(() => import('@/components/AboutSection'), { ssr: false, loading: () => <AboutSectionSkeleton /> });
const DynamicRadioSchedule = dynamic(() => import('@/components/RadioSchedule'), { ssr: false, loading: () => <RadioScheduleSkeleton /> });
const DynamicTeamSection = dynamic(() => import('@/components/TeamSection'), { ssr: false, loading: () => <TeamSectionSkeleton /> });
const DynamicRadioGallery = dynamic(() => import('@/components/RadioGallery'), { ssr: false, loading: () => <GallerySkeleton /> });
const DynamicPostCarousel = dynamic(() => import('@/components/PostCarousel'), { ssr: false, loading: () => <PostCarouselSkeleton /> });

interface HomePageClientProps {
    homePageData: any;
    scheduleData: any;
    teamData: any;
    galleryData: any;
    posts: any;
}

export default function HomePageClient({
    homePageData,
    scheduleData,
    teamData,
    galleryData,
    posts
}: HomePageClientProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return (
            <>
                <AboutSectionSkeleton />
                <RadioScheduleSkeleton />
                <TeamSectionSkeleton />
                <GallerySkeleton />
                <PostCarouselSkeleton />
            </>
        )
    }

    return (
        <>
            <DynamicAboutSection homePageData={homePageData} />
            <DynamicRadioSchedule scheduleData={scheduleData} />
            <DynamicTeamSection teamMembers={teamData} />
            <DynamicRadioGallery galleryData={galleryData} />
            <DynamicPostCarousel posts={posts} />
        </>
    )
}
