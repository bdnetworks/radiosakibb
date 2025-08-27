
'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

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


const DynamicRadioSchedule = dynamic(() => import('@/components/RadioSchedule'), { ssr: false, loading: () => <RadioScheduleSkeleton /> });
const DynamicTeamSection = dynamic(() => import('@/components/TeamSection'), { ssr: false, loading: () => <TeamSectionSkeleton /> });
const DynamicPostCarousel = dynamic(() => import('@/components/PostCarousel'), { ssr: false, loading: () => <PostCarouselSkeleton /> });

interface HomePageClientProps {
    scheduleData: any;
    teamData: any;
    posts: any;
}

export default function HomePageClient({
    scheduleData,
    teamData,
    posts
}: HomePageClientProps) {
    return (
        <>
            <DynamicRadioSchedule scheduleData={scheduleData} />
            <DynamicTeamSection teamMembers={teamData} />
            <DynamicPostCarousel posts={posts} />
        </>
    )
}
