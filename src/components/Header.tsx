'use client';

import Link from 'next/link';
import { Menu, Home, Info, Contact, Mic, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';
import AudioPlayer from './AudioPlayer';

const navLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'About Us', href: '/about', icon: Info },
  { name: 'Contact Us', href: '/contact', icon: Contact },
  { name: 'Admin', href: '/admin', icon: Mic },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-auto min-h-14 flex-col items-center justify-between gap-4 py-2 md:flex-row">
        <div className="flex w-full items-center justify-between md:w-auto">
          <div className="mr-4 flex items-center">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Image 
                  src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSg3Q0S_ao-A0Qp4A-0vQFr1LSB2VO0K8EXXMZYs0zEX_9w4y2Msnz3B6-vFfS2l5nF18sI-qPhT54k2E_ZAFmX4iS9SLIas5Xp2l8T-L1sY_8t7fDk8Yc1u_kU8F1j4u_9qM/s320/Radio%20Sakib%20Reborn%20Logo.png" 
                  alt="Radio Sakib Reborn" 
                  width={120}
                  height={37}
                  priority
                  className='object-contain'
                  data-ai-hint="logo"
                  />
            </Link>
          </div>
          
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
                     <Image 
                      src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSg3Q0S_ao-A0Qp4A-0vQFr1LSB2VO0K8EXXMZYs0zEX_9w4y2Msnz3B6-vFfS2l5nF18sI-qPhT54k2E_ZAFmX4iS9SLIas5Xp2l8T-L1sY_8t7fDk8Yc1u_kU8F1j4u_9qM/s320/Radio%20Sakib%20Reborn%20Logo.png" 
                      alt="Radio Sakib Reborn" 
                      width={150}
                      height={46}
                      className='object-contain'
                      data-ai-hint="logo"
                      />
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
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="w-full max-w-lg">
             <AudioPlayer />
          </div>
        </div>

        <div className="hidden items-center justify-end md:flex">
            <Button>
                <Handshake className="mr-2 h-4 w-4" />
                Become a Sponsor
            </Button>
        </div>
      </div>
      <nav className="hidden items-center justify-center gap-6 border-t border-border/40 py-2 text-sm md:flex">
        {navLinks.map((link) => (
            <Link
            key={link.name}
            href={link.href}
            className="transition-colors hover:text-foreground/80 text-foreground/60 flex items-center gap-1"
            >
            <link.icon className="h-4 w-4" />
            {link.name}
            </Link>
        ))}
      </nav>
    </header>
  );
}
