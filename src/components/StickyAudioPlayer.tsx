'use client';
import { Music4 } from 'lucide-react';
import { cn } from '@/lib/utils';
import AudioPlayer from './AudioPlayer';

interface StickyAudioPlayerProps {
  isVisible: boolean;
}

export default function StickyAudioPlayer({ isVisible }: StickyAudioPlayerProps) {
  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 transform transition-transform duration-300 ease-in-out',
        isVisible ? 'translate-y-0' : 'translate-y-full'
      )}
    >
      <div className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t border-primary/20 shadow-[0_-4px_15px_-5px_hsl(var(--primary)/0.2)]">
        <div className="container mx-auto flex max-w-4xl items-center justify-between gap-4 p-2">
            <div className="flex items-center gap-3">
              <Music4 className="h-8 w-8 animate-pulse text-primary" />
              <div className="hidden sm:block font-headline text-lg font-bold text-foreground">
                Now Playing
              </div>
            </div>
            <div className="w-full max-w-md">
                <AudioPlayer />
            </div>
        </div>
      </div>
    </div>
  );
}
