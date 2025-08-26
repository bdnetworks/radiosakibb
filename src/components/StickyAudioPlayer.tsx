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
      <div className="header-footer-bg animate-gradient-xy flex items-center justify-between gap-4 border-b-4 border-primary p-2 text-white shadow-lg">
        <div className="container mx-auto flex max-w-6xl items-center justify-between">
            <div className="flex items-center gap-3">
              <Music4 className="h-8 w-8 animate-pulse text-primary-foreground" />
              <div className="font-headline text-lg font-bold text-primary-foreground">
                Now Playing
              </div>
            </div>
            {audioSrc ? (
              <audio
                controls
                src={audioSrc}
                className="h-10 w-full max-w-xs rounded-full"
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
      <style jsx>{`
        .animate-gradient-xy {
          background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }
        
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        audio::-webkit-media-controls-panel {
            background-color: rgba(0,0,0,0.5);
            border-radius: 9999px;
        }
         audio::-webkit-media-controls-play-button,
         audio::-webkit-media-controls-volume-slider,
         audio::-webkit-media-controls-mute-button,
         audio::-webkit-media-controls-timeline {
            filter: invert(1);
         }
      `}</style>
    </div>
  );
}
