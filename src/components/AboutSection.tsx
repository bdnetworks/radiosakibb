'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { getHomePageData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { Skeleton } from './ui/skeleton';

const features = [
    {
        title: '24/7 Live Streaming',
        description: 'Non-stop music and shows, anytime, anywhere.'
    },
    {
        title: 'High-Quality Audio',
        description: 'Crystal clear sound for an immersive listening experience.'
    },
    {
        title: 'Song Requests',
        description: 'Engage with our RJs and request your favorite tracks.'
    }
];

function MusicWave({ index }: { index: number }) {
    return (
        <div className="flex items-center justify-center gap-1 h-10 w-10 p-2 rounded-full bg-primary/10 animate-dance">
            {Array(4).fill(0).map((_, i) => (
                <div
                    key={i}
                    className="wave-bar w-1.5 h-full bg-primary rounded-full"
                    style={{ animationDelay: `${(index * 250) + (i * 150)}ms` }}
                />
            ))}
        </div>
    );
}

const AboutSectionSkeleton = () => (
    <section className="py-8 md:py-12">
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


export default function AboutSection() {
    const [homePageData, setHomePageData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            const data = await getHomePageData();
            setHomePageData(data);
            setLoading(false);
        }
        loadData();
    }, []);

    if (loading) {
        return <AboutSectionSkeleton />;
    }
    
    const { aboutSection } = homePageData;

    return (
        <section className="py-8 md:py-12">
            <div className="container mx-auto max-w-6xl p-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    {/* Image Section - remains single column on mobile, first column on desktop */}
                    <div className="relative h-80 w-full rounded-lg overflow-hidden group shadow-lg border-4 border-primary/20 transition-transform duration-500 hover:-rotate-3 hover:scale-105 lg:col-span-1">
                        <Image 
                            src={aboutSection.image.src}
                            alt={aboutSection.image.alt}
                            fill
                            className="object-cover"
                            data-ai-hint={aboutSection.image.hint}
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>

                    {/* Text and Features Section - This will be a nested grid */}
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Content Section - first column in nested grid on md+, full width on mobile */}
                        <div className="md:col-span-1">
                            <h2 className="text-3xl font-headline font-bold text-primary mb-4">{aboutSection.title}</h2>
                            <p className="text-muted-foreground mb-6">
                                {aboutSection.description1}
                            </p>
                            <Button asChild size="lg" className="mt-4">
                                <Link href={aboutSection.button.href}>{aboutSection.button.text}</Link>
                            </Button>
                        </div>

                        {/* Features Section - second column in nested grid on md+, full width on mobile */}
                        <div className="md:col-span-1">
                            <div className="space-y-6">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <MusicWave index={index} />
                                        <div>
                                            <h4 className="font-semibold text-lg">{feature.title}</h4>
                                            <p className="text-muted-foreground text-sm">{feature.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
