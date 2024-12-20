export interface LyricsResponse {
  lyrics: string;
  title: string;
  artist: string;
  albumArtUrl?: string;
}

export interface ImagePrompt {
  prompt: string;
  imageUrl?: string;
}

export interface GeneratedImage {
  url: string;
}