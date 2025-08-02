'use client';
import { getAudioSource } from '@/ai/flows/get-audio-source';
import { useEffect, useState } from 'react';
import { Radio } from 'lucide-react';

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
    <div className="mb-8 rounded-lg border-2 border-primary/50 bg-card/80 p-4 shadow-lg shadow-primary/20 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <Radio className="h-8 w-8 text-primary" />
        <h2 className="text-xl font-bold text-primary-foreground font-headline">Listen Live</h2>
      </div>
      {error && <p className="mt-2 text-center text-destructive">{error}</p>}
      <div className="mt-4">
        {audioSrc ? (
          <audio
            controls
            className="w-full"
            src={audioSrc}
            autoPlay
          >
            Your browser does not support the audio element.
          </audio>
        ) : (
          <div className="flex items-center justify-center h-10">
              <p className='text-primary-foreground'>Loading player...</p>
          </div>
        )}
      </div>
    </div>
  );
}
