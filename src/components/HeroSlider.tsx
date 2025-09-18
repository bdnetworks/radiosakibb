'use client';
import React, { useCallback } from 'react';
import useEmblaCarousel, { EmblaOptionsType } from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { Button } from './ui/button';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { DotButton, useDotButton } from './ui/dot-button';
import { Skeleton } from './ui/skeleton';

const OPTIONS: EmblaOptionsType = { loop: true };

export default function HeroSlider({ slides }: { slides: any[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ]);
  
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi]);


  if (!slides || slides.length === 0) {
    return (
        <section className="w-full relative">
            <div className="relative h-[70vh] sm:h-[80vh] min-h-[500px] md:h-[70vh] overflow-hidden">
                <Skeleton className="h-full w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                    <div className='flex flex-col items-center'>
                        <Skeleton className="h-10 w-64 md:h-14 md:w-[400px] mb-2" />
                        <Skeleton className="h-10 w-56 md:h-14 md:w-[350px] mb-4" />
                        <Skeleton className="h-6 w-80 md:h-8 md:w-[600px] mb-8" />
                        <Skeleton className="h-14 w-40 rounded-full" />
                    </div>
                </div>
            </div>
        </section>
    );
  }

  return (
    <section className="w-full relative overflow-hidden group/slider" ref={emblaRef}>
        <div className="flex">
            {slides.map((slide, index) => (
            <div 
                key={index}
                className="min-w-0 flex-[0_0_100%] relative"
            >
                <div className="relative h-[70vh] sm:h-[80vh] min-h-[500px] md:h-[70vh] overflow-hidden">
                <Image
                    src={slide.image}
                    alt={slide.titleLine1}
                    fill
                    priority={index === 0}
                    className={cn(
                        'object-cover',
                         index === selectedIndex ? 'animate-ken-burns' : ''
                    )}
                    data-ai-hint={slide.hint}
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                    <div className={cn("transform transition-all duration-1000 ease-out", {"opacity-0 translate-y-10": index !== selectedIndex, "opacity-100 translate-y-0": index === selectedIndex})}>
                        <h1 className="text-4xl md:text-6xl font-headline font-bold text-shadow-lg uppercase animate-fade-in-down">
                            {slide.titleLine1}
                            <br/>
                            {slide.titleLine2}
                        </h1>
                        <p className="mt-4 text-md md:text-lg max-w-2xl text-shadow animate-fade-in-up animation-delay-300">
                            {slide.description}
                        </p>
                        <Button asChild className="mt-8 rounded-full bg-primary/80 backdrop-blur-sm border border-primary-foreground/20 px-8 py-6 text-lg hover:bg-primary animate-fade-in animation-delay-600" size="lg">
                            <Link href={slide.buttonLink}>
                                <Eye className="mr-2 h-5 w-5"/>
                                {slide.buttonText}
                            </Link>
                        </Button>
                    </div>
                </div>
                </div>
            </div>
            ))}
        </div>
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex gap-2">
            {scrollSnaps.map((_, index) => (
                <DotButton
                    key={index}
                    onClick={() => onDotButtonClick(index)}
                    className={cn('h-3 w-3 rounded-full bg-white/40 transition-all duration-300', {
                        'w-6 bg-white': index === selectedIndex,
                    })}
                />
            ))}
        </div>
        <Button 
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full h-12 w-12 p-0 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 text-white opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300"
            onClick={scrollPrev}
            variant="outline"
        >
            <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full h-12 w-12 p-0 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 text-white opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300"
            onClick={scrollNext}
            variant="outline"
        >
            <ChevronRight className="h-6 w-6" />
        </Button>
    </section>
  );
}
