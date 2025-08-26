'use client';

import Link from 'next/link';
import { Menu, Home, Info, Rss, Mic, Handshake, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';
import AudioPlayer from './AudioPlayer';

const navLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'About Us', href: '/about', icon: Info },
  { name: 'Radio Bushra', href: '#', icon: Rss },
  { name: 'Bangla Fonts', href: '#', icon: Mic },
  { name: 'Result52', href: '#', icon: Mic},
  { name: 'Contact Us', href: '/contact', icon: Mic },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-24 items-center justify-between">
        <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                    <Headphones className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold tracking-tighter" style={{ fontFamily: "'Fredoka One', cursive" }}>
                    SAKIB
                </span>
            </Link>
        </div>
        
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
              <Link
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-2 text-sm"
              >
              <link.icon className="h-4 w-4" />
              {link.name}
              </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
            <div className="hidden lg:block">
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
                    <Link href="/" className="mb-4 flex items-center gap-2" prefetch={false}>
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                            <Headphones className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <span className="text-2xl font-bold tracking-tighter" style={{ fontFamily: "'Fredoka One', cursive" }}>
                            SAKIB
                        </span>
                    </Link>
                    <nav className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                        <Button key={link.name} variant="ghost" className="justify-start gap-2" asChild>
                            <Link href={link.href}>
                            <link.icon className="h-4 w-4"/>
                            {link.name}
                            </Link>
                        </Button>
                        ))}
                    </nav>
                     <div className="mt-4 border-t pt-4">
                        <AudioPlayer />
                     </div>
                    </div>
                </SheetContent>
                </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}
