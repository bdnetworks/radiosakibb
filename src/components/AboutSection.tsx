'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { getHomePageData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { Card, CardContent } from './ui/card';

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
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative h-80 w-full rounded-lg overflow-hidden group shadow-lg">
                        <Image 
                            src={aboutSection.image.src}
                            alt={aboutSection.image.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            data-ai-hint={aboutSection.image.hint}
                        />
                    </div>
                    <div>
                         <h2 className="text-3xl font-headline font-bold text-primary mb-4">{aboutSection.title}</h2>
                        <div className="text-muted-foreground space-y-4">
                             <p>
                                {aboutSection.description1}
                            </p>
                            <p>
                                {aboutSection.description2}
                            </p>
                        </div>
                        <Button asChild size="lg" className="mt-6">
                            <Link href={aboutSection.button.href}>{aboutSection.button.text}</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
