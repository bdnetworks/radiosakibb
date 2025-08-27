'use client';
import { getPosts } from '@/lib/data';
import PostCard from './PostCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useEffect, useState } from 'react';
import type { Post } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

const PostCarouselSkeleton = () => (
    <section className="py-12">
        <div className="text-center mb-8">
            <Skeleton className="h-8 w-56 mx-auto" />
        </div>
        <div className="w-full px-12">
            <div className="flex -ml-4">
                {Array(3).fill(0).map((_, index) => (
                    <div key={index} className="basis-1/2 lg:basis-1/3 pl-4">
                        <div className="p-1">
                            <div className="space-y-3">
                                <Skeleton className="h-40 rounded-lg" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);


export default function PostCarousel() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPosts() {
      const fetchedPosts = await getPosts();
      setPosts(fetchedPosts);
      setLoading(false);
    }
    loadPosts();
  }, []);

  if (loading) {
    return <PostCarouselSkeleton />;
  }

  return (
    <section className="py-12">
      <h2 className="text-3xl font-headline font-bold text-primary mb-8 text-center">
        Recent Posts
      </h2>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {posts.map((post, index) => (
            <CarouselItem key={index} className="basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <PostCard post={post} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </section>
  );
}
