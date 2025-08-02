import AudioPlayer from '@/components/AudioPlayer';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import { getPosts } from '@/lib/data';

export default async function Home() {
  const posts = getPosts();

  return (
    <div className="container mx-auto max-w-6xl p-4 bg-card/90 rounded-lg my-4">
      <AudioPlayer />
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
        <aside className="md:col-span-1">
          <Sidebar />
        </aside>
      </div>
    </div>
  );
}
