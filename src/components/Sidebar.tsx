import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Music, Facebook, Tag } from "lucide-react"
import Link from "next/link";
import Image from "next/image";
import { getSidebarAdvertisement, getSidebarSongRequest } from "@/lib/data";

export default async function Sidebar({ tags }: { tags: string[] }) {
  const songRequestData = await getSidebarSongRequest();
  const adData = await getSidebarAdvertisement();

  return (
    <div className="space-y-8">
      {songRequestData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-headline">
              <Music className="h-5 w-5" />
              {songRequestData.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              {songRequestData.description}
            </p>
            <Button className="w-full" asChild>
              <Link href={songRequestData.buttonHref}>{songRequestData.buttonText}</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {adData && (
         <Card>
          <CardHeader className="p-0">
            <Link href={adData.adLink} className="block overflow-hidden rounded-t-lg group">
                <Image 
                  src={adData.imageSrc}
                  alt={adData.imageAlt}
                  width={400}
                  height={250}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint={adData.imageHint}
                />
            </Link>
          </CardHeader>
          <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-2">Advertisement</p>
              <h4 className="font-semibold font-headline text-md">
                <Link href={adData.adLink} className="hover:text-primary">
                  {adData.title}
                </Link>
              </h4>
              <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                <Link href={adData.buttonLink}>{adData.buttonText}</Link>
              </Button>
          </CardContent>
        </Card>
      )}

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
            {tags && tags.map((tag) => (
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
