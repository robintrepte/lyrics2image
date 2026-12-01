import { LyricsResponse } from '@/lib/types';

async function parseResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}`);
  }
  return data as T;
}

export async function getLyrics(songTitle: string): Promise<LyricsResponse> {
  const response = await fetch(`/api/lyrics?title=${encodeURIComponent(songTitle)}`);
  return parseResponse<LyricsResponse>(response);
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
  const data = await parseResponse<{ prompts: string[] }>(response);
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
  const data = await parseResponse<{ imageUrl: string }>(response);
  return data.imageUrl;
}