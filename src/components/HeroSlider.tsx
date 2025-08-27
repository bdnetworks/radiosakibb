'use client';
import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel, { EmblaOptionsType } from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { Button } from './ui/button';
import { Eye } from 'lucide-react';
import Link from 'next/link';
import { getHeroSliderData } from '@/lib/data';
import { cn } from '@/lib/utils';
import { DotButton, useDotButton } from './ui/dot-button';

const OPTIONS: EmblaOptionsType = { loop: true };

export default function HeroSlider() {
  const [slides, setSlides] = useState<any[]>([]);
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  useEffect(() => {
    async function loadData() {
        const data = await getHeroSliderData();
        setSlides(data);
    }
    loadData();
  }, []);

  if (!slides.length) {
    return <section className="w-full h-[70vh] bg-muted flex items-center justify-center">Loading Slides...</section>;
  }

  return (
    <section className="w-full relative overflow-hidden" ref={emblaRef}>
        <div className="flex">
            {slides.map((slide, index) => (
            <div 
                key={index}
                className="min-w-0 flex-[0_0_100%] relative"
            >
                <div className="relative h-[80vh] min-h-[500px] md:h-[70vh] overflow-hidden">
                <Image
                    src={slide.image}
                    alt={slide.titleLine1}
                    fill
                    className={cn(
                        'object-cover transition-opacity duration-1000 ease-in-out',
                        { 
                            'opacity-100 animate-zoom-fade-in': index === selectedIndex,
                            'opacity-0': index !== selectedIndex 
                        }
                    )}
                    data-ai-hint={slide.hint}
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
    </section>
  );
}
