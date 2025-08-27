'use client';
import Image from 'next/image';
import { getGalleryData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { Skeleton } from './ui/skeleton';
import { cn } from '@/lib/utils';

type GalleryImage = {
    src: string;
    alt: string;
    hint: string;
}

const GallerySkeleton = () => (
    <section className="py-12">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="inline-block w-20 h-1 mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
            <Skeleton className="rounded-lg aspect-square md:col-span-2 md:row-span-2" />
            <Skeleton className="rounded-lg aspect-square" />
            <Skeleton className="rounded-lg aspect-square" />
            <Skeleton className="rounded-lg aspect-square" />
            <Skeleton className="rounded-lg aspect-square" />
        </div>
    </section>
);


export default function RadioGallery() {
    const [galleryData, setGalleryData] = useState<{ title: string, galleryImages: GalleryImage[] } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            const rawData = await getGalleryData();
            const title = "RadioSakib Galleries";
            setGalleryData({ title, galleryImages: rawData });
            setLoading(false);
        }
        loadData();
    }, []);

    if (loading) {
        return <GallerySkeleton />;
    }
    
    if (!galleryData) return null;

    const { title, galleryImages } = galleryData;
    
    const imageClasses = [
        "md:col-span-2 md:row-span-2", // Image 1 (Large)
        "md:col-span-1 md:row-span-1", // Image 2
        "md:col-span-1 md:row-span-1", // Image 3
        "md:col-span-1 md:row-span-1", // Image 4
        "md:col-span-1 md:row-span-1", // Image 5
        "md:hidden", // Image 6 is hidden on desktop to make the grid perfect
    ];
    
    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">{title}</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 auto-rows-[200px] gap-2 sm:gap-4">
                {galleryImages.slice(0, 5).map((image: any, index: number) => {
                    return (
                        <div key={index} className={cn(
                            "relative rounded-lg overflow-hidden group", 
                            imageClasses[index]
                        )}>
                            <Image 
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={image.hint}
                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors"></div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
