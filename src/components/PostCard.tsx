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
    <Card className="overflow-hidden bg-card/80 border-primary/20 hover:border-primary/50 transition-all duration-300 group">
      <CardHeader className='p-0 relative'>
        <Link href={`/posts/${post.slug}`} prefetch={false} className="block overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            width={800}
            height={400}
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={post.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="font-headline text-xl leading-tight">
          <Link href={`/posts/${post.slug}`} className="hover:text-primary transition-colors" prefetch={false}>
            {post.title}
          </Link>
        </CardTitle>
         <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
            <div className='flex items-center gap-1.5'>
                <UserCircle className='h-3 w-3'/>
                <span>{post.author}</span>
            </div>
            <div className='flex items-center gap-1.5'>
                <Calendar className='h-3 w-3'/>
                <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
        </div>
        <p className="mt-3 text-sm text-foreground/70">{post.excerpt}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="link" className="p-0 text-sm">
          <Link href={`/posts/${post.slug}`} prefetch={false}>
            Read More &rarr;
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
