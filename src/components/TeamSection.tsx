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

export default function TeamSection({ teamMembers }: { teamMembers: any[] }) {
    return (
        <section className="py-6">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">Introduce Our Team</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            <Carousel
                opts={{
                    align: 'start',
                    loop: true,
                }}
                plugins={[
                    Autoplay({
                      delay: 3000,
                      stopOnInteraction: false,
                    }),
                  ]}
                className="w-full"
            >
                <CarouselContent className="-ml-4">
                    {teamMembers.map((member, index) => (
                        <CarouselItem key={index} className="basis-[45%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4">
                             <div className="p-1 text-center group">
                                <div className="relative mx-auto h-48 w-48 sm:h-60 sm:w-60 mb-4 overflow-hidden rounded-lg border-4 border-primary/10 transition-colors group-hover:border-primary/30">
                                    <Image 
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        data-ai-hint={member.hint}
                                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />
                                </div>
                                <p className="font-bold text-lg">{member.name}</p>
                                <p className="text-muted-foreground">{member.role}</p>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-[-1rem] top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
                <CarouselNext className="absolute right-[-1rem] top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
            </Carousel>
        </section>
    )
}
