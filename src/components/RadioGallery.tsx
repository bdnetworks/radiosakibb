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
            // Assuming the title is static for now as it's not in the CSV
            const title = "RadioSakib Galleries";
            setGalleryData({ title, galleryImages: rawData.slice(0, 6) }); // Ensure we only use 6 images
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
        "md:col-span-2 md:row-span-2", // Large
        "md:col-span-1 md:row-span-1", // Small
        "md:col-span-1 md:row-span-1", // Small
        "md:col-span-1 md:row-span-2", // Medium Tall
        "md:col-span-1 md:row-span-1", // Small
        "md:col-span-1 md:row-span-1", // Small
    ];
    
    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">{title}</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[200px] gap-2 sm:gap-4">
                {galleryImages.map((image: any, index: number) => {
                    return (
                        <div key={index} className={cn(
                            "relative rounded-lg overflow-hidden group", 
                            imageClasses[index % 6]
                        )}>
                            <Image 
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={image.hint}
                                sizes="(max-width: 768px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors"></div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
