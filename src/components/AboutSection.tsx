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
        return <section className="py-16 md:py-24">Loading...</section>;
    }
    
    const { aboutSection } = homePageData;

    return (
        <section className="relative py-16 md:py-24 overflow-hidden">
             <div className="absolute inset-0">
                <Image 
                    src={aboutSection.image.src}
                    alt={aboutSection.image.alt}
                    fill
                    className="object-cover w-full h-full opacity-20"
                    data-ai-hint={aboutSection.image.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/50"></div>
             </div>
            <div className="container mx-auto max-w-6xl p-4 relative z-10">
                <div className="grid md:grid-cols-5 gap-8 items-center">
                    <div className="md:col-span-3">
                         <Card className="bg-card/80 backdrop-blur-sm border-border/20">
                            <CardContent className="p-8">
                                <h2 className="text-3xl font-headline font-bold text-primary mb-4">{aboutSection.title}</h2>
                                <p className="text-muted-foreground mb-4">
                                    {aboutSection.description1}
                                </p>
                                <p className="text-muted-foreground mb-6">
                                    {aboutSection.description2}
                                </p>
                                <Button asChild size="lg">
                                    <Link href={aboutSection.button.href}>{aboutSection.button.text}</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                    {/* The right column can be left empty or used for another small element if needed */}
                    <div className="md:col-span-2"></div>
                </div>
            </div>
        </section>
    )
}
