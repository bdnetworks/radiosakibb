'use server'

import type { Post } from '@/lib/types';
import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';

// Helper function to read and parse a CSV file
function readCsvFile(filePath: string): Promise<any[]> {
  const fullPath = path.join(process.cwd(), filePath);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  
  return new Promise((resolve, reject) => {
    Papa.parse(fileContents, {
      header: true,
      skipEmptyLines: true,
      transform: (value, header) => {
         // Handle arrays for tags, hosts, avatars
        if (['tags', 'hosts', 'avatars'].includes(header as string)) {
          return value.split(',').map(item => item.trim()).filter(Boolean);
        }
        return value;
      },
      complete: (results) => {
        resolve(results.data);
      },
      error: (error: any) => {
        reject(error);
      }
    });
  });
}

// Single object data needs different handling
async function readCsvFileAsObject(filePath: string): Promise<any> {
    const data = await readCsvFile(filePath);
    return data[0] || null;
}

export async function getHeaderData() {
  const header = await readCsvFileAsObject('src/data/header.csv');
  const navLinks = await readCsvFile('src/data/header_navLinks.csv');
  const sponsorButton = await readCsvFileAsObject('src/data/header_sponsorButton.csv');
  return { ...header, navLinks, sponsorButton };
}

export async function getHeroSliderData() {
  return readCsvFile('src/data/heroSlider.csv');
}

export async function getHomePageData() {
  const aboutSection = await readCsvFileAsObject('src/data/homePage_aboutSection.csv');
  const button = await readCsvFileAsObject('src/data/homePage_button.csv');
  const image = await readCsvFileAsObject('src/data/homePage_image.csv');
  return { aboutSection: { ...aboutSection, button, image } };
}

export async function getScheduleData() {
  const data = await readCsvFile('src/data/schedule.csv');
  const dayOrder = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  data.sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day));
  return data;
}

export async function getTeamData() {
  return readCsvFile('src/data/team.csv');
}

export async function getGalleryData() {
  return readCsvFile('src/data/gallery.csv');
}

export async function getRadioData() {
  return readCsvFileAsObject('src/data/radio.csv');
}

export async function getFooterData() {
  const footer = await readCsvFileAsObject('src/data/footer.csv');
  const poweredBy = await readCsvFileAsObject('src/data/footer_poweredBy.csv');
  return { ...footer, poweredBy };
}

export async function getPosts(): Promise<Post[]> {
  const posts: Post[] = await readCsvFile('src/data/posts.csv');
  // Sort posts by date in descending order
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts: Post[] = await readCsvFile('src/data/posts.csv');
  return posts.find(post => post.slug === slug);
}

export async function getTags(): Promise<string[]> {
  const posts: Post[] = await readCsvFile('src/data/posts.csv');
  const allTags = posts.flatMap(post => post.tags || []);
  return [...new Set(allTags)];
}

export async function getSidebarSongRequest() {
    return readCsvFileAsObject('src/data/sidebar_songRequest.csv');
}

export async function getSidebarAdvertisement() {
    return readCsvFileAsObject('src/data/sidebar_advertisement.csv');
}
