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
import { Card, CardContent } from '@/components/ui/card';

const slides = [
  {
    image: 'https://picsum.photos/1200/600',
    hint: 'radio station',
    title: 'Welcome to Radio Sakib Reborn',
    description: 'Your favorite online radio station, reimagined.',
  },
  {
    image: 'https://picsum.photos/1200/600',
    hint: 'live music',
    title: 'Live Shows Every Weekend',
    description: 'Tune in for exclusive live performances and DJ sets.',
  },
  {
    image: 'https://picsum.photos/1200/600',
    hint: 'podcast microphone',
    title: 'New Podcasts Weekly',
    description: 'Discover new stories and insights from our amazing hosts.',
  },
];

export default function HeroSlider() {
  return (
    <section className="w-full">
      <Carousel
        className="w-full"
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        opts={{
            loop: true,
        }}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[70vh] min-h-[400px]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover brightness-50"
                  data-ai-hint={slide.hint}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                  <h1 className="text-4xl md:text-6xl font-headline font-bold text-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-lg md:text-xl max-w-2xl text-shadow">
                    {slide.description}
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      </Carousel>
    </section>
  );
}
