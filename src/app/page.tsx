import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import { getPosts } from '@/lib/data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Radio } from 'lucide-react';
import AudioPlayer from '@/components/AudioPlayer';

export default async function Home() {
  const posts = getPosts();

  return (
    <>
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center text-white">
          <Image
              src="https://picsum.photos/1200/800"
              alt="Hero background"
              fill
              className="absolute inset-0 z-0 object-cover brightness-50"
              data-ai-hint="mixing console"
          />
          <div className="relative z-10 p-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-shadow-lg font-headline">RADIO SAKIB LIVE RADIO STATION</h1>
              <p className="text-lg md:text-xl text-foreground/80 mb-8 text-shadow">Listen with the ears & understand with the heart</p>
              <Button size="lg" className="bg-primary/90 hover:bg-primary">
                  <Radio className="mr-2 h-5 w-5" />
                  Listen in Radiobox
              </Button>
          </div>
      </section>

      <div className="container mx-auto max-w-6xl p-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="p-4">
              <h2 className="mb-4 text-2xl font-bold font-headline text-primary">Recent Posts</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          </div>
          <aside className="md:col-span-1">
            <Sidebar />
          </aside>
        </div>
      </div>
    </>
  );
}
