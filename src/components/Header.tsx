'use client';

import Link from 'next/link';
import { Menu, Search, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { navLinks } from '@/lib/data';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="border-b bg-card/90">
      <div className="container mx-auto flex h-24 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <Image 
            src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjSg3Q0S_ao-A0Qp4A-0vQFr1LSB2VO0K8EXXMZYs0zEX_9w4y2Msnz3B6-vFfS2l5nF18sI-qPhT54k2E_ZAFmX4iS9SLIas5Xp2l8T-L1sY_8t7fDk8Yc1u_kU8F1j4u_9qM/s320/Radio%20Sakib%20Reborn%20Logo.png" 
            alt="Radio Sakib Reborn" 
            width={240}
            height={75}
            priority
            className='object-contain'
            data-ai-hint="logo"
            />
        </Link>
        <div className="hidden items-center gap-4 md:flex">
          <nav className="flex items-center gap-2">
            {navLinks.map((link) => (
              <Button key={link.name} variant="ghost" asChild>
                <Link href={link.href}>{link.name.toUpperCase()}</Link>
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-2 rounded-md border p-1">
            <Input
              type="search"
              placeholder="Search..."
              className="h-8 border-none focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
              <Search className="h-4 w-4" />
              <span className="sr-only">Search</span>
            </Button>
          </div>
        </div>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 p-4">
                <Link href="/" className="mb-4 flex items-center gap-2">
                  <Music className="h-6 w-6 text-primary" />
                  <span className="font-bold text-foreground">Radio Sakib Reborn</span>
                </Link>
                <div className="relative mb-4">
                  <Input type="search" placeholder="Search..." className="pr-10" />
                  <Button variant="ghost" size="icon" className="absolute right-0 top-0 h-full">
                     <Search className="h-4 w-4" />
                     <span className="sr-only">Search</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Button key={link.name} variant="ghost" className="justify-start" asChild>
                       <Link href={link.href}>{link.name}</Link>
                    </Button>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
