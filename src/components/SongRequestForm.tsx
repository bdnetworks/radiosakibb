'use client';

import { useRef, FormEvent } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Send, PartyPopper, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function SongRequestForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const emailTo = "saakib.com@gmail.com";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') as string;
    const song = formData.get('song') as string;
    const artist = formData.get('artist') as string;
    const message = formData.get('message') as string;

    const mailtoLink = `mailto:${emailTo}?subject=${encodeURIComponent(
      `Song Request: ${song} by ${artist}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\n\nSong: ${song}\nArtist: ${artist}\n\nDedication / Message:\n${message}`
    )}`;

    window.location.href = mailtoLink;

    toast({
      title: 'Success!',
      description: 'Your email client has been opened to send the song request.',
       action: (
          <div className="p-2 rounded-full bg-background">
            <PartyPopper className="h-5 w-5 text-primary" />
          </div>
        )
    });
    formRef.current?.reset();
  };


  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Your Name</Label>
        <Input id="name" name="name" placeholder="Your Name" required/>
      </div>
      <div className="space-y-2">
        <Label htmlFor="song">Song Title</Label>
        <Input id="song" name="song" placeholder="e.g., Bohemian Rhapsody" required/>
      </div>
      <div className="space-y-2">
        <Label htmlFor="artist">Artist Name</Label>
        <Input id="artist" name="artist" placeholder="e.g., Queen" required/>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Dedication / Message (Optional)</Label>
        <Textarea id="message" name="message" placeholder="Your message here..." rows={5} />
      </div>
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
         <Button className="w-full" asChild>
            <Link href="https://wa.me/8801711466850" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Request on WhatsApp
            </Link>
        </Button>
        <Button type="submit" variant="outline" className="w-full">
            <Send className="mr-2 h-4 w-4" />
            Send Request via Email
        </Button>
      </div>
    </form>
  );
}
