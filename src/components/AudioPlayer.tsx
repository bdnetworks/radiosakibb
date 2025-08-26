'use client';
import { getAudioSource } from '@/ai/flows/get-audio-source';
import { useEffect, useState, useRef } from 'react';
import { Card } from './ui/card';

export default function AudioPlayer() {
  const [audioSrc, setAudioSrc] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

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
  }, []);

  return (
    <div className="relative z-20 my-2">
      <Card className="overflow-hidden border-2 border-primary/50 shadow-lg shadow-primary/20 backdrop-blur-sm bg-card/80">
        {error && <p className="p-4 text-center text-destructive">{error}</p>}
        <div className="p-2">
          {audioSrc ? (
            <audio controls className="w-full h-10" src={audioSrc} autoPlay>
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
  );
}
