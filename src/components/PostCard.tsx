import type { Post } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, UserCircle } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Card className="overflow-hidden bg-background/50">
      <CardHeader className='p-0'>
        <Link href={`/posts/${post.slug}`} prefetch={false}>
          <Image
            src={post.image}
            alt={post.title}
            width={800}
            height={400}
            className="aspect-video w-full object-cover"
            data-ai-hint={post.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-2xl">
          <Link href={`/posts/${post.slug}`} className="hover:text-primary transition-colors" prefetch={false}>
            {post.title}
          </Link>
        </CardTitle>
        <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
            <div className='flex items-center gap-1.5'>
                <UserCircle className='h-4 w-4'/>
                <span>{post.author}</span>
            </div>
            <div className='flex items-center gap-1.5'>
                <Calendar className='h-4 w-4'/>
                <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
        </div>
        <p className="mt-4 text-foreground/80">{post.excerpt}</p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="link" className="p-0">
          <Link href={`/posts/${post.slug}`} prefetch={false}>
            Read More &rarr;
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
