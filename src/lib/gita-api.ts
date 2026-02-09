import type { Chapter, Verse } from './types';

const API_BASE_URL = 'https://gita-api.vercel.app';

export async function getChapters(): Promise<Chapter[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/chapters`);
    if (!response.ok) {
      throw new Error('Failed to fetch chapters');
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching chapters:", error);
    return [];
  }
}

export async function getVerse(chapter: number, verse: number): Promise<Verse | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/slok/${chapter}/${verse}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch verse ${chapter}.${verse}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching verse ${chapter}.${verse}:`, error);
    return null;
  }
}
