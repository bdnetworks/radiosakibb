import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';

const teamMembers = [
    { name: 'DJ Sakib', role: 'Founder & Host', image: 'https://picsum.photos/400/400', hint: 'male portrait' },
    { name: 'Aria', role: 'Co-Host & Producer', image: 'https://picsum.photos/400/400', hint: 'female portrait' },
    { name: 'Leo', role: 'Music Director', image: 'https://picsum.photos/400/400', hint: 'male portrait professional' },
    { name: 'Nina', role: 'Community Manager', image: 'https://picsum.photos/400/400', hint: 'female portrait professional' },
]

export default function TeamSection() {
    return (
        <section className="py-12">
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 text-center">Our Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {teamMembers.map(member => (
                    <Card key={member.name} className="text-center overflow-hidden">
                        <CardHeader className="p-0">
                            <div className="relative h-60">
                                <Image 
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={member.hint}
                                />
                            </div>
                        </CardHeader>
                        <CardContent className="p-4">
                            <p className="font-bold text-lg">{member.name}</p>
                            <p className="text-primary">{member.role}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
