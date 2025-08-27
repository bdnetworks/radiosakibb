
import type { Post } from '@/lib/types';
import { sanityClient } from './sanity-client';
import { groq } from 'next-sanity';

// The JSON files are no longer the primary source of truth.
// The functions below will now fetch all data from Sanity.

const imageUrlBuilder = (source: any) =>
  sanityClient.config().useCdn ?
  `https://cdn.sanity.io/images/${sanityClient.config().projectId}/${sanityClient.config().dataset}/${source.asset._ref.replace('image-', '').replace('-jpg', '.jpg').replace('-png', '.png').replace('-gif', '.gif')}` :
  source;


export async function getHeaderData() {
  try {
    const data = await sanityClient.fetch(
      groq`*[_type == "header" && id == "main-header"][0]`
    );
    if (data?.logo?.src) data.logo.src = imageUrlBuilder(data.logo.src);
    return data;
  } catch (error) {
    console.error("Failed to fetch header data from Sanity:", error);
    return null; 
  }
}

export async function getHeroSliderData() {
  try {
    const data = await sanityClient.fetch(
      groq`*[_type == "heroSlide"]{..., "image": image.asset->url} | order(order asc)`
    );
    return data;
  } catch (error) {
    console.error("Failed to fetch hero slider data from Sanity:", error);
    return [];
  }
}

export async function getHomePageData() {
    try {
        const data = await sanityClient.fetch(
          groq`*[_type == "homePage" && id == "main-home"][0]{..., aboutSection{..., image{..., "src": src.asset->url}}}`
        );
        return data;
    } catch (error) {
        console.error("Failed to fetch home page data from Sanity:", error);
        return null;
    }
}

export async function getScheduleData() {
    try {
        const data = await sanityClient.fetch(
          groq`*[_type == "schedule"]{..., "image": image.asset->url, "avatars": avatars[].asset->url} | order(day, time asc)`
        );
        return data;
    } catch (error) {
        console.error("Failed to fetch schedule data from Sanity:", error);
        return [];
    }
}

export async function getTeamData() {
    try {
        const data = await sanityClient.fetch(
          groq`*[_type == "teamMember"]{..., "image": image.asset->url} | order(order asc)`
        );
        return data;
    } catch (error) {
        console.error("Failed to fetch team data from Sanity:", error);
        return [];
    }
}

export async function getGalleryData() {
    try {
        const data = await sanityClient.fetch(
          groq`*[_type == "gallery" && id == "main-gallery"][0]{..., galleryImages[]{..., "src": src.asset->url}}`
        );
        return data;
    } catch (error) {
        console.error("Failed to fetch gallery data from Sanity:", error);
        return null;
    }
}

export async function getRadioData() {
    try {
        return await sanityClient.fetch(
        groq`*[_type == "radio" && id == "main-radio"][0]`
        );
    } catch (error) {
        console.error("Failed to fetch radio data from Sanity:", error);
        return null;
    }
}

export async function getFooterData() {
    try {
        return await sanityClient.fetch(
        groq`*[_type == "footer" && id == "main-footer"][0]`
        );
    } catch (error) {
        console.error("Failed to fetch footer data from Sanity:", error);
        return null;
    }
}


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
    return []; // Fallback to empty array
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
        return undefined;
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
        return [];
    }
}
