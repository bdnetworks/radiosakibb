'use client';

import Link from 'next/link';
import { Menu, Home, Info, Rss, Mic, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';
import AudioPlayer from './AudioPlayer';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import StickyAudioPlayer from './StickyAudioPlayer';
import { useAppContext } from './AppContext';

const navLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'About Us', href: '/about', icon: Info },
  { name: 'Radio Bushra', href: '#', icon: Rss },
  { name: 'Bangla Fonts', href: '#', icon: Mic },
  { name: 'Result52', href: '#', icon: Mic },
  { name: 'Contact Us', href: '/contact', icon: Mic },
];

export default function Header() {
  const { setIsHeaderPlayerVisible } = useAppContext();
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isStickyPlayerVisible, setIsStickyPlayerVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY <= 100) {
        setIsHeaderHidden(false);
        setIsStickyPlayerVisible(false);
        setIsHeaderPlayerVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsHeaderHidden(true);
        setIsStickyPlayerVisible(true);
        setIsHeaderPlayerVisible(false);
      } else {
        // Scrolling up
        setIsHeaderHidden(false);
        setIsStickyPlayerVisible(true);
        setIsHeaderPlayerVisible(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, setIsHeaderPlayerVisible]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-transform duration-300',
          isHeaderHidden ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <div className="container flex h-24 items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 mr-auto">
              <Link href="/">
                  <Image
                      src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSg3Q0S_ao-A0Qp4A-0vQFr1LSB2VO0K8EXXMZYs0zEX_9w4y2Msnz3B6-vFfS2l5nF18sI-qPhT54k2E_ZAFmX4iS9SLIas5Xp2l8T-L1sY_8t7fDk8Yc1u_kU8F1j4u_9qM/s320/Radio%20Sakib%20Reborn%20Logo.png"
                      alt="Radio Sakib Reborn"
                      width={200}
                      height={50}
                      className="h-auto"
                  />
              </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2 text-sm font-medium"
              >
                <link.icon className="h-4 w-4" />
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4 ml-6">
            <div className={cn("hidden lg:block transition-opacity duration-300", isStickyPlayerVisible ? "opacity-0" : "opacity-100")}>
              <AudioPlayer />
            </div>
            <Button variant="outline" className="hidden sm:flex border-primary text-primary hover:bg-primary/10">
                <Handshake className="mr-2 h-4 w-4" />
                Become a Sponsor
            </Button>

            {/* Mobile Nav Trigger */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <div className="flex flex-col gap-4 p-4">
                  <Link href="/" className="mb-4" prefetch={false}>
                      <Image
                        src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSg3Q0S_ao-A0Qp4A-0vQFr1LSB2VO0K8EXXMZYs0zEX_9w4y2Msnz3B6-vFfS2l5nF18sI-qPhT54k2E_ZAFmX4iS9SLIas5Xp2l8T-L1sY_8t7fDk8Yc1u_kU8F1j4u_9qM/s320/Radio%20Sakib%20Reborn%20Logo.png"
                        alt="Radio Sakib Reborn"
                        width={150}
                        height={38}
                        className="h-auto"
                      />
                    </Link>
                    <nav className="flex flex-col gap-2">
                      {navLinks.map((link) => (
                        <Button key={link.name} variant="ghost" className="justify-start gap-2" asChild>
                          <Link href={link.href}>
                            <link.icon className="h-4 w-4" />
                            {link.name}
                          </Link>
                        </Button>
                      ))}
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      <StickyAudioPlayer isVisible={isStickyPlayerVisible} />
    </>
  );
}
