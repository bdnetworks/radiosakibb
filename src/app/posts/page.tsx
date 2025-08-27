import { getPosts } from "@/lib/data";
import PostCard from "@/components/PostCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog",
    description: "Read the latest news, articles, and stories from the team at Radio Bushra.",
    alternates: {
        canonical: '/posts',
    },
    openGraph: {
        title: 'Blog | Radio Bushra',
        description: 'Read the latest news, articles, and stories from the team at Radio Bushra.',
    },
};

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto max-w-6xl p-4 py-8">
      <Card className="mb-8 overflow-hidden group">
         <div className="relative h-56 w-full">
            <Image 
                src="https://picsum.photos/1200/400"
                alt="Our Blog"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="library books"
                sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
                <CardTitle className="text-4xl font-headline text-white">Our Blog</CardTitle>
            </div>
        </div>
      </Card>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold">No posts yet</h2>
          <p className="mt-2 text-muted-foreground">Check back later for new articles!</p>
        </div>
      )}
    </div>
  );
}
