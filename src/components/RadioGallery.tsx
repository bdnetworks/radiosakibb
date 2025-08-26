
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
import { getGalleryData } from '@/lib/data';

export default function RadioGallery() {
    const galleryData = getGalleryData();
    const { title, galleryImages } = galleryData;
    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">{title}</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            
            {/* Mobile Grid Layout */}
            <div className="grid grid-cols-2 md:hidden gap-2 sm:gap-4">
                {galleryImages.map((image, index) => (
                    <div key={index} className={`relative rounded-lg overflow-hidden group ${
                        index === 0 ? 'row-span-2' : ''
                    } ${
                        index === 2 ? 'col-span-2 row-span-2 aspect-[4/3]' : 'aspect-square'
                    }`}>
                        <Image 
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                            data-ai-hint={image.hint}
                            sizes="(max-width: 768px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors"></div>
                    </div>
                ))}
            </div>

            {/* Desktop Carousel Layout */}
            <div className="hidden md:block">
                <Carousel
                    opts={{
                        align: 'start',
                        loop: true,
                    }}
                    plugins={[
                        Autoplay({
                          delay: 3500,
                        }),
                      ]}
                    className="w-full"
                >
                    <CarouselContent>
                        {galleryImages.map((image, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                                 <div className="p-1">
                                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden group">
                                        <Image 
                                            src={image.src}
                                            alt={image.alt}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            data-ai-hint={image.hint}
                                        />
                                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </section>
    )
}
