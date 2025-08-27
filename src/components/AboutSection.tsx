'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';
import { getHomePageData } from '@/lib/data';
import { useEffect, useState } from 'react';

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
        return <section className="py-12">Loading...</section>;
    }
    
    const { aboutSection } = homePageData;

    return (
        <section className="py-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">{aboutSection.title}</h2>
                    <p className="text-muted-foreground mb-4">
                        {aboutSection.description1}
                    </p>
                    <p className="text-muted-foreground mb-6">
                        {aboutSection.description2}
                    </p>
                    <Button asChild>
                        <Link href={aboutSection.button.href}>{aboutSection.button.text}</Link>
                    </Button>
                </div>
                <div className="relative h-80 rounded-lg overflow-hidden group">
                    <Image 
                        src={aboutSection.image.src}
                        alt={aboutSection.image.alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={aboutSection.image.hint}
                    />
                </div>
            </div>
        </section>
    )
}
