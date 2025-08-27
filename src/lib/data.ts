
import type { Post } from '@/lib/types';
import { sanityClient } from './sanity-client';
import { groq } from 'next-sanity';

// Mock data for fallback or initial development
import postsData from '@/data/posts.json';
import headerData from '@/data/header.json';
import heroSliderData from '@/data/heroSlider.json';
import homePageData from '@/data/homePage.json';
import scheduleData from '@/data/schedule.json';
import teamData from '@/data/team.json';
import galleryData from '@/data/gallery.json';
import radioData from '@/data/radio.json';
import footerData from '@/data/footer.json';

const posts: Post[] = postsData as Post[];

// Note: For Sanity integration, you'd replace these with API calls.
// The functions are kept for structural reference and can be updated
// to fetch data from Sanity.

export const getHeaderData = () => headerData;
export const getHeroSliderData = () => heroSliderData;
export const getHomePageData = () => homePageData;
export const getScheduleData = () => scheduleData;
export const getTeamData = () => teamData;
export const getGalleryData = () => galleryData;
export const getRadioData = () => radioData;
export const getFooterData = () => footerData;

export async function getPosts(): Promise<Post[]> {
  try {
    return await sanityClient.fetch(
      groq`*[_type == "post"] | order(date desc){
        _id,
        title,
        "slug": slug.current,
        "image": image.asset->url,
        imageHint,
        excerpt,
        content,
        author,
        date,
        tags
      }`
    );
  } catch (error) {
    console.error("Failed to fetch posts from Sanity:", error);
    return postsData as Post[]; // Fallback to local data
  }
}


export async function getPostBySlug(slug: string): Promise<Post | undefined> {
    try {
        return await sanityClient.fetch(
        groq`*[_type == "post" && slug.current == $slug][0]{
            _id,
            title,
            "slug": slug.current,
            "image": image.asset->url,
            imageHint,
            excerpt,
            content,
            author,
            date,
            tags
        }`,
        { slug }
        );
    } catch (error) {
        console.error(`Failed to fetch post '${slug}' from Sanity:`, error);
        return posts.find((post) => post.slug === slug);
    }
}

export async function getTags(): Promise<string[]> {
    try {
        const allPosts: Post[] = await sanityClient.fetch(
            groq`*[_type == "post"]{tags}`
        );
        const allTags = allPosts.flatMap(post => post.tags || []);
        return [...new Set(allTags)];
    } catch (error) {
        console.error("Failed to fetch tags from Sanity:", error);
        const allTags = posts.flatMap(post => post.tags);
        return [...new Set(allTags)];
    }
}
