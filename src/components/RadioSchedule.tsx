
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
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Waves, Mic, Music, Coffee, Moon } from 'lucide-react';
import { getScheduleData } from '@/lib/data';

const iconMap: { [key: string]: React.ElementType } = {
    Waves,
    Mic,
    Music,
    Coffee,
    Moon,
};

export default function RadioSchedule() {
    const scheduleData = getScheduleData();

    const renderShowCard = (show: any, index: number) => {
        const IconComponent = show.icon ? iconMap[show.icon] : null;
        return (
            <Card key={index} className="relative aspect-[4/3.5] w-full overflow-hidden rounded-xl text-white shadow-lg transition-transform hover:scale-105 group">
                <Image
                    src={show.image}
                    alt={show.show}
                    fill
                    className="object-cover brightness-75 group-hover:brightness-60 transition-all duration-300"
                    data-ai-hint={show.hint}
                />
                <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-sm font-semibold">{show.day} - {show.time}</p>
                            <p className="text-xl font-bold font-headline">{show.show}</p>
                        </div>
                        {IconComponent && <IconComponent className="h-6 w-6 text-white/80" />}
                    </div>

                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold">{show.hosts.join(', ')}</p>
                        <div className="flex items-center">
                            {show.avatars.map((avatar: string, i: number) => (
                                 <Avatar key={i} className={`h-10 w-10 border-2 border-primary/50 ${i > 0 ? '-ml-4' : ''}`}>
                                    <AvatarImage src={avatar} alt={show.hosts[i] || 'Host'} />
                                    <AvatarFallback>{show.hosts[i]?.charAt(0) || 'H'}</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>
        );
    }
    
    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">Show Schedule</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            <Carousel
                opts={{
                    align: 'start',
                    loop: true,
                }}
                plugins={[
                    Autoplay({
                      delay: 4000,
                    }),
                  ]}
                className="w-full"
            >
                <CarouselContent>
                    {scheduleData.map((show, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                           <div className="p-1">
                             {renderShowCard(show, index)}
                           </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
            </Carousel>
        </section>
    );
}
