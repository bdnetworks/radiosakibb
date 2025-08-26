
'use client';
import { useState } from 'react';
import { Card, CardContent } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Waves } from 'lucide-react';

const scheduleData = {
    saturday: [
        { time: '08:00 - 10:00pm', show: 'Tiny Time Talks', hosts: ['RJ Sumu', 'Monty', 'Rony'], image: 'https://picsum.photos/400/300', hint: 'mixing console', avatars: ['https://picsum.photos/100', 'https://picsum.photos/101', 'https://picsum.photos/102'] },
        { time: '09:15 - 10:45pm', show: 'Public Reaction', hosts: ['RJ Mahmud'], image: 'https://picsum.photos/400/300', hint: 'retro radio', icon: Waves, avatars: ['https://picsum.photos/103'] },
        { time: '03:15 - 04:55am', show: 'Couple Story', hosts: ['RJ Bonny', 'Imran'], image: 'https://picsum.photos/400/300', hint: 'vintage microphone', avatars: ['https://picsum.photos/104', 'https://picsum.photos/105'] },
        { time: '05:25 - 06:30pm', show: 'Transport Signal', hosts: ['RJ Ayman'], image: 'https://picsum.photos/400/300', hint: 'stage lights', avatars: ['https://picsum.photos/106'] },
        { time: '01:45 - 02:30am', show: 'Comedy Nightclub', hosts: ['RJ Rony'], image: 'https://picsum.photos/400/300', hint: 'audio mixer', avatars: ['https://picsum.photos/107'] },
        { time: '04:45 - 05:30am', show: 'Knowledge sharing', hosts: ['RJ Nusrat'], image: 'https://picsum.photos/400/300', hint: 'coffee cup', avatars: ['https://picsum.photos/108'] },
        { time: '02:45 - 03:10pm', show: 'Music for Emotion', hosts: ['RJ Farhan'], image: 'https://picsum.photos/400/300', hint: 'studio microphone', avatars: ['https://picsum.photos/109'] },
        { time: '06:45 - 08:10am', show: 'Education for abroad', hosts: ['Team Abroad'], image: 'https://picsum.photos/400/300', hint: 'sound board', avatars: ['https://picsum.photos/110', 'https://picsum.photos/111'] },
    ],
    sunday: [],
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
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
                                <AvatarImage src={avatar} alt={show.hosts[i]} />
                                <AvatarFallback>{show.hosts[i]?.charAt(0)}</AvatarFallback>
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

