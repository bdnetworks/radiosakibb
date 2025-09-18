'use server'

import type { Post } from '@/lib/types';
import fs from 'fs';
import path from 'path';

// Helper function to read and parse a JSON file
function readJsonFile<T>(filePath: string): Promise<T> {
  const fullPath = path.join(process.cwd(), filePath);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  return JSON.parse(fileContents);
}

export async function getHeaderData() {
  return readJsonFile<any>('src/data/header.json');
}

export async function getHeroSliderData() {
  return readJsonFile<any[]>('src/data/heroSlider.json');
}

export async function getHomePageData() {
  return readJsonFile<any>('src/data/homePage.json');
}

export async function getScheduleData() {
  const data = await readJsonFile<any[]>('src/data/schedule.json');
  const dayOrder = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  data.sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day));
  return data;
}

export async function getTeamData() {
  return readJsonFile<any[]>('src/data/team.json');
}

export async function getGalleryData() {
  return readJsonFile<any[]>('src/data/gallery.json');
}

export async function getRadioData() {
  return readJsonFile<any>('src/data/radio.json');
}

export async function getFooterData() {
  return readJsonFile<any>('src/data/footer.json');
}

export async function getPosts(): Promise<Post[]> {
  const posts = await readJsonFile<Post[]>('src/data/posts.json');
  // Sort posts by date in descending order
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts = await readJsonFile<Post[]>('src/data/posts.json');
  return posts.find(post => post.slug === slug);
}

export async function getTags(): Promise<string[]> {
  const posts = await readJsonFile<Post[]>('src/data/posts.json');
  const allTags = posts.flatMap(post => post.tags || []);
  return [...new Set(allTags)];
}

export async function getSidebarSongRequest() {
    return readJsonFile<any>('src/data/sidebar_songRequest.json');
}

export async function getSidebarAdvertisement() {
    return readJsonFile<any>('src/data/sidebar_advertisement.json');
}
