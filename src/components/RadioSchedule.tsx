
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

const scheduleData = [
    { time: '08:00 - 10:00pm', day: 'Saturday', show: 'Tiny Time Talks', hosts: ['RJ Sumu', 'Monty', 'Rony'], image: 'https://picsum.photos/400/300?s=1', hint: 'mixing console', avatars: ['https://picsum.photos/100', 'https://picsum.photos/101', 'https://picsum.photos/102'] },
    { time: '09:15 - 10:45pm', day: 'Saturday', show: 'Public Reaction', hosts: ['RJ Mahmud'], image: 'https://picsum.photos/400/300?s=2', hint: 'retro radio', icon: Waves, avatars: ['https://picsum.photos/103'] },
    { time: '07:00 - 09:00am', day: 'Sunday', show: 'Morning Drive', hosts: ['RJ Clara'], image: 'https://picsum.photos/400/300?s=5', hint: 'sunrise coffee', icon: Coffee, avatars: ['https://picsum.photos/112'] },
    { time: '11:00 - 01:00pm', day: 'Sunday', show: 'Indie Hits', hosts: ['DJ Alex'], image: 'https://picsum.photos/400/300?s=6', hint: 'guitar player', icon: Music, avatars: ['https://picsum.photos/113'] },
    { time: '08:00 - 10:00am', day: 'Monday', show: 'Global Beats', hosts: ['DJ Rico'], image: 'https://picsum.photos/400/300?s=9', hint: 'world map', avatars: ['https://picsum.photos/117'] },
    { time: '10:00 - 12:00pm', day: 'Tuesday', show: 'Tech Talks', hosts: ['RJ Nova', 'RJ Bit'], image: 'https://picsum.photos/400/300?s=11', hint: 'circuit board', icon: Mic, avatars: ['https://picsum.photos/119', 'https://picsum.photos/120'] },
    { time: '09:00 - 11:00am', day: 'Wednesday', show: 'Acoustic Mornings', hosts: ['RJ Melody'], image: 'https://picsum.photos/400/300?s=13', hint: 'acoustic guitar', icon: Coffee, avatars: ['https://picsum.photos/122'] },
    { time: '10:00 - 11:59pm', day: 'Thursday', show: 'Midnight Whispers', hosts: ['RJ Luna'], image: 'https://picsum.photos/400/300?s=17', hint: 'city at night', icon: Moon, avatars: ['https://picsum.photos/126'] },
    { time: '07:00 - 09:00pm', day: 'Friday', show: 'Friday Night Live', hosts: ['The Whole Crew'], image: 'https://picsum.photos/400/300?s=19', hint: 'live concert', icon: Waves, avatars: ['https://picsum.photos/100', 'https://picsum.photos/103', 'https://picsum.photos/112'] },
];


export default function RadioSchedule() {
    
    const renderShowCard = (show: any, index: number) => (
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
                    {show.icon && <show.icon className="h-6 w-6 text-white/80" />}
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
