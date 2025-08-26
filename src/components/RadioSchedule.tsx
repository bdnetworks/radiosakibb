
'use client';
import { useState } from 'react';
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Waves, Mic, Music, Coffee, Moon } from 'lucide-react';

const scheduleData = {
    saturday: [
        { time: '08:00 - 10:00pm', show: 'Tiny Time Talks', hosts: ['RJ Sumu', 'Monty', 'Rony'], image: 'https://picsum.photos/400/300?s=1', hint: 'mixing console', avatars: ['https://picsum.photos/100', 'https://picsum.photos/101', 'https://picsum.photos/102'] },
        { time: '09:15 - 10:45pm', show: 'Public Reaction', hosts: ['RJ Mahmud'], image: 'https://picsum.photos/400/300?s=2', hint: 'retro radio', icon: Waves, avatars: ['https://picsum.photos/103'] },
        { time: '03:15 - 04:55am', show: 'Couple Story', hosts: ['RJ Bonny', 'Imran'], image: 'https://picsum.photos/400/300?s=3', hint: 'vintage microphone', avatars: ['https://picsum.photos/104', 'https://picsum.photos/105'] },
        { time: '05:25 - 06:30pm', show: 'Transport Signal', hosts: ['RJ Ayman'], image: 'https://picsum.photos/400/300?s=4', hint: 'stage lights', avatars: ['https://picsum.photos/106'] },
    ],
    sunday: [
        { time: '07:00 - 09:00am', show: 'Morning Drive', hosts: ['RJ Clara'], image: 'https://picsum.photos/400/300?s=5', hint: 'sunrise coffee', icon: Coffee, avatars: ['https://picsum.photos/112'] },
        { time: '11:00 - 01:00pm', show: 'Indie Hits', hosts: ['DJ Alex'], image: 'https://picsum.photos/400/300?s=6', hint: 'guitar player', icon: Music, avatars: ['https://picsum.photos/113'] },
        { time: '03:00 - 05:00pm', show: 'Talk Time', hosts: ['RJ Farah', 'Guest'], image: 'https://picsum.photos/400/300?s=7', hint: 'interview setup', icon: Mic, avatars: ['https://picsum.photos/114', 'https://picsum.photos/115'] },
        { time: '09:00 - 11:00pm', show: 'Late Night Jazz', hosts: ['RJ Miles'], image: 'https://picsum.photos/400/300?s=8', hint: 'saxophone player', icon: Moon, avatars: ['https://picsum.photos/116'] },
    ],
    monday: [
        { time: '08:00 - 10:00am', show: 'Global Beats', hosts: ['DJ Rico'], image: 'https://picsum.photos/400/300?s=9', hint: 'world map', avatars: ['https://picsum.photos/117'] },
        { time: '01:00 - 03:00pm', show: 'Retro Rewind', hosts: ['RJ Oldskool'], image: 'https://picsum.photos/400/300?s=10', hint: 'cassette tapes', icon: Music, avatars: ['https://picsum.photos/118'] },
    ],
    tuesday: [
        { time: '10:00 - 12:00pm', show: 'Tech Talks', hosts: ['RJ Nova', 'RJ Bit'], image: 'https://picsum.photos/400/300?s=11', hint: 'circuit board', icon: Mic, avatars: ['https://picsum.photos/119', 'https://picsum.photos/120'] },
        { time: '05:00 - 07:00pm', show: 'Rock On', hosts: ['DJ Spike'], image: 'https://picsum.photos/400/300?s=12', hint: 'electric guitar', icon: Music, avatars: ['https://picsum.photos/121'] },
    ],
    wednesday: [
        { time: '09:00 - 11:00am', show: 'Acoustic Mornings', hosts: ['RJ Melody'], image: 'https://picsum.photos/400/300?s=13', hint: 'acoustic guitar', icon: Coffee, avatars: ['https://picsum.photos/122'] },
        { time: '02:00 - 04:00pm', show: 'The Lounge', hosts: ['RJ Smooth'], image: 'https://picsum.photos/400/300?s=14', hint: 'comfy sofa', avatars: ['https://picsum.photos/123'] },
        { time: '08:00 - 10:00pm', show: 'Electronic Dreams', hosts: ['DJ Glitch'], image: 'https://picsum.photos/400/300?s=15', hint: 'synthesizer', icon: Waves, avatars: ['https://picsum.photos/124'] },
    ],
    thursday: [
        { time: '12:00 - 02:00pm', show: 'Hip-Hop Hour', hosts: ['MC Flow'], image: 'https://picsum.photos/400/300?s=16', hint: 'graffiti wall', icon: Music, avatars: ['https://picsum.photos/125'] },
        { time: '10:00 - 11:59pm', show: 'Midnight Whispers', hosts: ['RJ Luna'], image: 'https://picsum.photos/400/300?s=17', hint: 'city at night', icon: Moon, avatars: ['https://picsum.photos/126'] },
    ],
    friday: [
        { time: '04:00 - 06:00pm', show: 'Weekend Warmup', hosts: ['DJ Spark'], image: 'https://picsum.photos/400/300?s=18', hint: 'disco ball', avatars: ['https://picsum.photos/127'] },
        { time: '07:00 - 09:00pm', show: 'Friday Night Live', hosts: ['The Whole Crew'], image: 'https://picsum.photos/400/300?s=19', hint: 'live concert', icon: Waves, avatars: ['https://picsum.photos/100', 'https://picsum.photos/103', 'https://picsum.photos/112'] },
        { time: '10:00 - 12:00am', show: 'After Party', hosts: ['DJ Vibe'], image: 'https://picsum.photos/400/300?s=20', hint: 'party lights', avatars: ['https://picsum.photos/128'] },
    ],
};

type Day = keyof typeof scheduleData;

export default function RadioSchedule() {
    const [activeTab, setActiveTab] = useState<Day>('saturday');

    const renderShowCard = (show: any, index: number) => (
        <Card key={index} className="relative aspect-[4/3] w-full overflow-hidden rounded-xl text-white shadow-lg transition-transform hover:scale-105">
            <Image
                src={show.image}
                alt={show.show}
                fill
                className="object-cover brightness-75"
                data-ai-hint={show.hint}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/60 to-transparent">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-semibold">{show.time}</p>
                        <p className="text-xl font-bold font-headline">{show.show}</p>
                    </div>
                    {show.icon && <show.icon className="h-6 w-6 text-white/80" />}
                </div>

                <div className="relative h-10">
                    <div className="absolute bottom-0 right-0 flex items-center">
                        {show.avatars.map((avatar: string, i: number) => (
                             <Avatar key={i} className={`h-10 w-10 border-2 border-primary/50 ${i > 0 ? '-ml-4' : ''}`}>
                                <AvatarImage src={avatar} alt={show.hosts[i] || 'Host'} />
                                <AvatarFallback>{show.hosts[i]?.charAt(0) || 'H'}</AvatarFallback>
                            </Avatar>
                        ))}
                    </div>
                </div>
            </div>
             <div className="absolute bottom-[-25px] left-4">
                <p className="text-sm font-semibold">{show.hosts.join(', ')}</p>
            </div>
        </Card>
    );
    
    return (
        <section className="py-12">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary">Show Schedule</h2>
                <div className="inline-block w-20 h-1 bg-primary mt-2 rounded-full"></div>
            </div>
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as Day)} className="w-full">
                <TabsList className="grid w-full grid-cols-3 md:grid-cols-7 mb-8 bg-transparent p-0">
                    {Object.keys(scheduleData).map(day => (
                        <TabsTrigger 
                            key={day} 
                            value={day}
                            className="capitalize text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg rounded-md"
                        >
                            {day}
                        </TabsTrigger>
                    ))}
                </TabsList>
                
                {Object.entries(scheduleData).map(([day, shows]) => (
                     <TabsContent key={day} value={day}>
                        {shows.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {shows.map(renderShowCard)}
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-64">
                                <p className="text-muted-foreground">No shows scheduled for {day}.</p>
                            </div>
                        )}
                    </TabsContent>
                ))}
            </Tabs>
        </section>
    );
}
