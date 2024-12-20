import { LyricsResponse, ImagePrompt } from '@/lib/types';

export async function getLyrics(songTitle: string): Promise<LyricsResponse> {
  const response = await fetch(`/api/lyrics?title=${encodeURIComponent(songTitle)}`);
  const data: LyricsResponse = await response.json();
  return data;
}

export async function generateImagePrompts(
  lyrics: string,
  songTitle: string,
  includeSongTitle: boolean
): Promise<string[]> {
  const response = await fetch('/api/generate-prompts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lyrics, songTitle, includeSongTitle }),
  });
  const data = await response.json();
  return data.prompts;
}

export async function generateImage(
  prompt: string,
  aspectRatio: string,
  modelVersion: string
): Promise<string> {
  const response = await fetch('/api/generate-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, aspectRatio, modelVersion }),
  });
  const data = await response.json();
  return data.imageUrl;
}