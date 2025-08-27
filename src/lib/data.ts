'use server'

import type { Post } from '@/lib/types';
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

// Helper function to read and parse a YAML file
function readYamlFile(filePath: string): any {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    // Use fs.readFileSync as this is a server-only module
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    return yaml.load(fileContents);
  } catch (error) {
    console.error(`Error reading or parsing YAML file at ${filePath}:`, error);
    return null;
  }
}

export async function getHeaderData() {
  return readYamlFile('src/data/header.yml');
}

export async function getHeroSliderData() {
  return readYamlFile('src/data/heroSlider.yml');
}

export async function getHomePageData() {
  return readYamlFile('src/data/homePage.yml');
}

export async function getScheduleData() {
  const data: any[] = readYamlFile('src/data/schedule.yml');
  if (!data) return [];
  const dayOrder = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  data.sort((a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day));
  return data;
}

export async function getTeamData() {
  return readYamlFile('src/data/team.yml');
}

export async function getGalleryData() {
  return readYamlFile('src/data/gallery.yml');
}

export async function getRadioData() {
  return readYamlFile('src/data/radio.yml');
}

export async function getFooterData() {
  return readYamlFile('src/data/footer.yml');
}

export async function getPosts(): Promise<Post[]> {
  const posts = readYamlFile('src/data/posts.yml');
  if (!posts) return [];
  // Sort posts by date in descending order
  return posts.sort((a: Post, b: Post) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const posts: Post[] = readYamlFile('src/data/posts.yml');
  if (!posts) return undefined;
  return posts.find(post => post.slug === slug);
}

export async function getTags(): Promise<string[]> {
  const posts: Post[] = readYamlFile('src/data/posts.yml');
  if (!posts) return [];
  const allTags = posts.flatMap(post => post.tags || []);
  return [...new Set(allTags)];
}
