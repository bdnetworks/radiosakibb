'use server';

import { suggestTags } from '@/ai/flows/suggest-tags';
import { z } from 'zod';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Schema for Tag Suggestion
const SuggestTagsActionSchema = z.object({
  text: z.string().min(50, 'Please provide at least 50 characters of text.'),
});

interface SuggestTagsState {
  tags?: string[];
  error?: string;
}

export async function handleSuggestTags(
  prevState: SuggestTagsState,
  formData: FormData
): Promise<SuggestTagsState> {
  const text = formData.get('text') as string;

  const validatedFields = SuggestTagsActionSchema.safeParse({ text });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.text?.join(', '),
    };
  }

  try {
    const result = await suggestTags({ text });
    return { tags: result.tags };
  } catch (e) {
    return { error: 'An error occurred while suggesting tags. Please try again.' };
  }
}

// Schema for Song Request Form
const SongRequestSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  song: z.string().min(1, 'Song title is required.'),
  artist: z.string().min(1, 'Artist name is required.'),
  message: z.string().optional(),
});

interface SongRequestState {
  message?: string;
  error?: string;
}

export async function handleSongRequest(
  prevState: SongRequestState,
  formData: FormData
): Promise<SongRequestState> {
  const validatedFields = SongRequestSchema.safeParse({
    name: formData.get('name'),
    song: formData.get('song'),
    artist: formData.get('artist'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.name?.join(', ') ||
             validatedFields.error.flatten().fieldErrors.song?.join(', ') ||
             validatedFields.error.flatten().fieldErrors.artist?.join(', '),
    };
  }

  // Simulate network delay
  await sleep(1000);
  
  // In a real app, you would send this data to your backend, a database, or an email service.
  console.log('New Song Request:', validatedFields.data);

  return { message: 'Thank you! Your song request has been submitted successfully.' };
}

// Schema for Contact Form
const ContactFormSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  email: z.string().email('Please enter a valid email address.'),
  subject: z.string().min(1, 'Subject is required.'),
  message: z.string().min(10, 'Message must be at least 10 characters long.'),
});

interface ContactFormState {
  message?: string;
  error?: string;
}

export async function handleContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = ContactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
     const fieldErrors = validatedFields.error.flatten().fieldErrors;
     const errorMessage = Object.values(fieldErrors).flat().join(', ');
    return {
      error: errorMessage,
    };
  }

  // Simulate network delay
  await sleep(1000);

  // In a real app, you would send this data to your backend, a database, or an email service.
  console.log('New Contact Message:', validatedFields.data);

  return { message: 'Thank you for your message! We will get back to you soon.' };
}
