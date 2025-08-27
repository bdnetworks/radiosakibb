export interface Post {
  _id?: string; // This might not be available from YAML files
  slug: string;
  title: string;
  image: string;
  imageHint: string;
  excerpt: string;
  content: string; // Changed from 'any' to 'string' as YAML will hold HTML content
  author: string;
  date: string;
  tags: string[];
}
