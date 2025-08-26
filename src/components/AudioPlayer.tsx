'use client';
import { getAudioSource } from '@/ai/flows/get-audio-source';
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import StickyAudioPlayer from './StickyAudioPlayer';
import { Card } from './ui/card';

export default function AudioPlayer() {
  const [audioSrc, setAudioSrc] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isSticky, setIsSticky] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchAudioSource() {
      try {
        const result = await getAudioSource();
        setAudioSrc(result.url);
      } catch (err) {
        console.error('Error fetching audio source:', err);
        setError('Could not load audio stream.');
        // Fallback to a default stream if the flow fails
        setAudioSrc('https://stream.radiosakib.net/8000/stream');
      }
    }
    fetchAudioSource();

    const handleScroll = () => {
      if (playerRef.current) {
        // Show sticky player when the user scrolls past the main player
        setIsSticky(window.scrollY > playerRef.current.offsetTop + playerRef.current.offsetHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <div ref={playerRef} className="relative mb-8 -mt-20 z-20">
        <Card className="overflow-hidden border-2 border-primary/50 shadow-lg shadow-primary/20 backdrop-blur-sm bg-card/80">
          <div className="relative h-24 w-full">
            <Image
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7b3k_lY8w7U-s4d8c_Z-p5a3g7f6h9j1l0k_R-J_l7P-n4O-d8b8c7/s1600/listen-live.gif"
              alt="Listen Live"
              layout="fill"
              objectFit="cover"
              unoptimized
              data-ai-hint="listen live banner"
            />
          </div>
          {error && <p className="p-4 text-center text-destructive">{error}</p>}
          <div className="p-4">
            {audioSrc ? (
              <audio controls className="w-full" src={audioSrc} autoPlay>
                Your browser does not support the audio element.
              </audio>
            ) : (
              <div className="flex h-10 items-center justify-center">
                <p className="text-primary-foreground">Loading player...</p>
              </div>
            )}
          </div>
        </Card>
      </div>
      <StickyAudioPlayer audioSrc={audioSrc} isVisible={isSticky} />
    </>
  );
}
