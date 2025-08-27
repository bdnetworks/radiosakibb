'use client';
import Image from 'next/image';
import { getGalleryData } from '@/lib/data';
import { useEffect, useState } from 'react';
import { Skeleton } from './ui/skeleton';

type GalleryImage = {
    src: string;
    alt: string;
    hint: string;
}

const gridClasses = [
    "col-span-2 row-span-2", // 1
    "col-span-1 row-span-1", // 2
    "col-span-1 row-span-2", // 3
    "col-span-1 row-span-1", // 4
    "col-span-2 row-span-1", // 5
    "col-span-1 row-span-1", // 6
    "col-span-1 row-span-1", // 7
    "col-span-2 row-span-2", // 8
];

const GallerySkeleton = () => (
    <section className="py-12">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="inline-block w-20 h-1 mt-2 rounded-full" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 auto-rows-[minmax(150px,_auto)] md:auto-rows-[minmax(0,_250px)]">
            {gridClasses.map((gridClass, index) => (
                <Skeleton key={index} className={`rounded-lg ${gridClass}`} />
            ))}
        </div>
    </section>
);


export default function RadioGallery() {
    const [galleryData, setGalleryData] = useState<{ title: string, galleryImages: GalleryImage[] } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            // CSV will return an array with one object containing title
            const rawData = await getGalleryData();
            // Assuming the first row is the title, and the rest are images
            const galleryImages = rawData as GalleryImage[];
            setGalleryData({ title: "RadioSakib Galleries", galleryImages });
            setLoading(false);
        }
        loadData();
    }, []);

    if (loading) {
        return <GallerySkeleton />;
    }
    
    if (!galleryData) return null;

    const { title, galleryImages } = galleryData;
    
    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">{title}</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 auto-rows-[minmax(150px,_auto)] md:auto-rows-[minmax(0,_250px)]">
                {galleryImages.map((image: any, index: number) => {
                     // Use modulo to loop through grid classes if there are more images than classes
                    const gridClass = gridClasses[index % gridClasses.length];
                    return (
                        <div key={index} className={`relative rounded-lg overflow-hidden group ${gridClass}`}>
                            <Image 
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={image.hint}
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors"></div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
