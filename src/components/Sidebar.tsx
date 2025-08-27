'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Music, Facebook, Tag, Mic } from "lucide-react"
import { getTags } from "@/lib/data"
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Sidebar() {
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    async function loadTags() {
      const fetchedTags = await getTags();
      setTags(fetchedTags);
    }
    loadTags();
  }, []);


  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-headline">
            <Music className="h-5 w-5" />
            Request a Song
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-muted-foreground">
            Got a song you want to hear? Let us know and we'll try to play it!
          </p>
          <Button className="w-full" asChild>
            <Link href="/song-request">Go to Request Page</Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="p-0">
          <Link href="#" className="block overflow-hidden rounded-t-lg group">
              <Image 
                src="https://picsum.photos/400/250"
                alt="Advertisement"
                width={400}
                height={250}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="headphones audio"
              />
          </Link>
        </CardHeader>
        <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">Advertisement</p>
            <h4 className="font-semibold font-headline text-md">
              <Link href="#" className="hover:text-primary">
                Experience Pure Sound with Aura Headphones
              </Link>
            </h4>
            <Button variant="outline" size="sm" className="w-full mt-4" asChild>
              <Link href="#">Learn More</Link>
            </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-headline">
            <Facebook className="h-5 w-5" />
            Our Facebook Page
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* A proper Facebook widget would require their SDK. This is a placeholder. */}
          <div className="flex h-32 items-center justify-center rounded-md bg-muted">
            <p className="text-sm text-muted-foreground">Facebook Page Plugin</p>
          </div>
           <Button className="w-full mt-4" asChild>
            <Link href="https://facebook.com" target="_blank">Like our Page</Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-headline">
            <Tag className="h-5 w-5" />
            Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="capitalize hover:bg-accent cursor-pointer">
                    {tag}
                </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
