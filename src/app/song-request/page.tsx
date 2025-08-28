import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import SongRequestForm from "@/components/SongRequestForm";

export const metadata: Metadata = {
    title: "Song Request",
    description: "Request your favorite song to be played on Radio Bushra. Let us know what you want to hear!",
    alternates: {
        canonical: '/song-request',
    },
    openGraph: {
        title: 'Song Request | Radio Bushra',
        description: 'Request your favorite song to be played on Radio Bushra. Let us know what you want to hear!',
    },
};

export default function SongRequestPage() {
  return (
    <div className="container mx-auto max-w-5xl p-4 py-8">
      <Card>
         <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Music className="h-10 w-10 text-primary"/>
          </div>
          <CardTitle className="text-4xl font-headline">Request a Song</CardTitle>
          <CardDescription className="text-lg">
            Got a song you want to hear? Let us know and we'll try to play it for you!
          </CardDescription>
        </CardHeader>
        <CardContent>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="relative h-full min-h-[400px] rounded-lg overflow-hidden group">
                <Image 
                    src="https://picsum.photos/600/800?music"
                    alt="Song request"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint="jukebox music"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
            <div>
                <h3 className="text-2xl font-semibold mb-4 font-headline text-primary">Your Request Details</h3>
                <SongRequestForm />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
