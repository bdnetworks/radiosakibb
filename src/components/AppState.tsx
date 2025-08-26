'use client';

import { useState, useEffect, useRef } from "react";

export default function AppState({ children }: { children: React.ReactNode }) {
    const mainPlayerRef = useRef<HTMLDivElement>(null);
    const [isStickyPlayerVisible, setIsStickyPlayerVisible] = useState(false);
  
    useEffect(() => {
      const handleScroll = () => {
        if (mainPlayerRef.current) {
          const { bottom } = mainPlayerRef.current.getBoundingClientRect();
          setIsStickyPlayerVisible(bottom < 0);
        } else {
            // If main player is not on the page, check scroll position
            setIsStickyPlayerVisible(window.scrollY > 300);
        }
      };
  
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    return <>{children}</>;
}
