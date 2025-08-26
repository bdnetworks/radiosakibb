'use client';
import { Music4 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StickyAudioPlayerProps {
  audioSrc: string | undefined;
  isVisible: boolean;
}

export default function StickyAudioPlayer({ audioSrc, isVisible }: StickyAudioPlayerProps) {
  return (
    <div
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transform transition-transform duration-300 ease-in-out',
        isVisible ? 'translate-y-0' : '-translate-y-full'
      )}
    >
      <div className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex max-w-6xl items-center justify-between gap-4 p-2 text-white">
            <div className="flex items-center gap-3">
              <Music4 className="h-8 w-8 animate-pulse text-primary" />
              <div className="hidden sm:block font-headline text-lg font-bold text-foreground">
                Now Playing
              </div>
            </div>
            {audioSrc ? (
              <audio
                controls
                src={audioSrc}
                className="h-10 w-full max-w-xs"
              >
                Your browser does not support the audio element.
              </audio>
            ) : (
              <div className="flex h-10 items-center">
                <p>Loading...</p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
