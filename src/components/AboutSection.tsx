import Image from 'next/image';
import { Button } from './ui/button';
import Link from 'next/link';

export default function AboutSection() {
    return (
        <section className="py-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">About Radio Sakib Reborn</h2>
                    <p className="text-muted-foreground mb-4">
                        We are a community-driven online radio station dedicated to bringing you the best music, engaging talk shows, and a platform for new artists. Our mission is to connect people through the power of sound.
                    </p>
                    <p className="text-muted-foreground mb-6">
                        From our humble beginnings, we have grown into a vibrant community of listeners and creators. Join us on our journey and be part of something special.
                    </p>
                    <Button asChild>
                        <Link href="/about">Learn More</Link>
                    </Button>
                </div>
                <div className="relative h-80 rounded-lg overflow-hidden">
                    <Image 
                        src="https://picsum.photos/600/400"
                        alt="Radio station team"
                        fill
                        className="object-cover"
                        data-ai-hint="radio team"
                    />
                </div>
            </div>
        </section>
    )
}
