'use client';
import { getAudioSource } from '@/ai/flows/get-audio-source';
import { useEffect, useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';
import { useAppContext } from './AppContext';
import { cn } from '@/lib/utils';

export default function AudioPlayer({ className }: { className?: string }) {
  const [audioSrc, setAudioSrc] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { isPlaying, setIsPlaying } = useAppContext();

  useEffect(() => {
    async function fetchAudioSource() {
      try {
        const result = await getAudioSource();
        setAudioSrc(result.url);
      } catch (err) {
        console.error('Error fetching audio source:', err);
        setError('Could not load audio stream.');
        setAudioSrc('https://stream.radiosakib.net/8000/stream');
      }
    }
    fetchAudioSource();
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className={cn("flex items-center gap-4", className)}>
        {audioSrc && (
            <audio ref={audioRef} src={audioSrc} preload="auto" />
        )}
        <button
            onClick={togglePlayPause}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            >
            {isPlaying ? (
                <Pause className="h-8 w-8" />
            ) : (
                <Play className="h-8 w-8" />
            )}
        </button>
        <div className='hidden sm:block'>
            <h3 className="font-bold text-lg text-foreground">Listen Live</h3>
            <p className="text-sm text-muted-foreground">Radio Sakib Reborn</p>
        </div>
    </div>
  );
}
