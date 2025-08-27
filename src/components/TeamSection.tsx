'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { getTeamData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { Skeleton } from './ui/skeleton';

const TeamSectionSkeleton = () => (
    <section className="py-12">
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

export default function TeamSection() {
    const [teamMembers, setTeamMembers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            const data = await getTeamData();
            setTeamMembers(data);
            setLoading(false);
        }
        loadData();
    }, []);

    if (loading) {
        return <TeamSectionSkeleton />;
    }

    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">Introduce Our Team</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            <Carousel
                opts={{
                    align: 'start',
                    loop: true,
                }}
                plugins={[
                    Autoplay({
                      delay: 3000,
                    }),
                  ]}
                className="w-full"
            >
                <CarouselContent className="-ml-2">
                    {teamMembers.map((member, index) => (
                        <CarouselItem key={index} className="basis-1/2 md:basis-1/3 lg:basis-1/4 pl-2">
                             <div className="p-1 text-center group">
                                <div className="relative mx-auto h-48 w-48 sm:h-60 sm:w-60 mb-4 overflow-hidden rounded-lg border-4 border-primary/10 transition-colors group-hover:border-primary/30">
                                    <Image 
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        data-ai-hint={member.hint}
                                    />
                                </div>
                                <p className="font-bold text-lg">{member.name}</p>
                                <p className="text-muted-foreground">{member.role}</p>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-[-1rem] top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
                <CarouselNext className="absolute right-[-1rem] top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
            </Carousel>
        </section>
    )
}
