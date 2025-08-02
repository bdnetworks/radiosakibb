import AudioPlayer from '@/components/AudioPlayer';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import { getPosts } from '@/lib/data';

export default async function Home() {
  const posts = getPosts();

  return (
    <div className="container mx-auto max-w-6xl p-4">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <AudioPlayer />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
