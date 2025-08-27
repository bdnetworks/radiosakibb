'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { getHomePageData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Radio, Music, MessageCircle, Headphones } from 'lucide-react';

const features = [
    {
        icon: Radio,
        title: '24/7 Live Streaming',
        description: 'Non-stop music and shows, anytime, anywhere.'
    },
    {
        icon: Headphones,
        title: 'High-Quality Audio',
        description: 'Crystal clear sound for an immersive listening experience.'
    },
    {
        icon: MessageCircle,
        title: 'Song Requests',
        description: 'Engage with our RJs and request your favorite tracks.'
    }
];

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
        return <section className="py-12 md:py-16">Loading...</section>;
    }
    
    const { aboutSection } = homePageData;

    return (
        <section className="py-12 md:py-16">
            <div className="container mx-auto max-w-6xl p-4">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 items-center">
                    {/* Image Section */}
                    <div className="relative h-96 w-full rounded-lg overflow-hidden group shadow-lg col-span-2 lg:col-span-1">
                        <Image 
                            src={aboutSection.image.src}
                            alt={aboutSection.image.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            data-ai-hint={aboutSection.image.hint}
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>

                    {/* Content Section */}
                    <div className="col-span-2 sm:col-span-1">
                        <h2 className="text-3xl font-headline font-bold text-primary mb-4">{aboutSection.title}</h2>
                        <p className="text-muted-foreground mb-6">
                            {aboutSection.description1}
                        </p>
                        <Button asChild size="lg" className="mt-8">
                            <Link href={aboutSection.button.href}>{aboutSection.button.text}</Link>
                        </Button>
                    </div>

                    {/* Features Section */}
                    <div className="col-span-2 sm:col-span-1">
                        <div className="space-y-4">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                                        <feature.icon className="h-6 w-6" />
                                    </div>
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
        </section>
    )
}
