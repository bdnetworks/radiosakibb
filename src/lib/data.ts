import type { Post } from '@/lib/types';
import postsData from '@/data/posts.json';

const posts: Post[] = postsData as Post[];

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Admin', href: '/admin' },
];

export const getPosts = (): Post[] => {
    return posts;
};

export const getPostBySlug = (slug: string): Post | undefined => {
  return posts.find((post) => post.slug === slug);
};

export const getTags = (): string[] => {
  const allTags = posts.flatMap(post => post.tags);
  return [...new Set(allTags)];
}
