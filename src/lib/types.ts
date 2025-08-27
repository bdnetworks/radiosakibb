export interface Post {
  _id: string;
  slug: string;
  title: string;
  image: string;
  imageHint: string;
  excerpt: string;
  content: any; // Sanity content is a complex object
  author: string;
  date: string;
  tags: string[];
}
