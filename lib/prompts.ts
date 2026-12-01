const BASE_SYSTEM_PROMPT =
  'You are an expert at creating evocative image generation prompts. Generate exactly 3 detailed prompts for Flux 1.1 Pro model based on song lyrics. Each prompt should be instantly recognizable to fans of the song, incorporating iconic elements, memorable scenes, and distinctive imagery from the lyrics. Include specific visual references that are synonymous with the song while maintaining artistic quality. Focus on key moments, signature visuals, and memorable metaphors from the lyrics.';

const TEXT_IN_IMAGE_INSTRUCTION =
  'Each prompt should include a relevant text phrase from the lyrics naturally integrated into the scene.';

const OUTPUT_FORMAT_INSTRUCTION =
  'Return only the prompts, one per line, without numbers or prefixes.';

export function buildSystemPrompt(includeSongTitle: boolean): string {
  return [BASE_SYSTEM_PROMPT, includeSongTitle && TEXT_IN_IMAGE_INSTRUCTION, OUTPUT_FORMAT_INSTRUCTION]
    .filter(Boolean)
    .join(' ');
}

export function buildUserPrompt(songTitle: string, lyrics: string): string {
  return `Create 3 image generation prompts based on these lyrics from the song "${songTitle}": ${lyrics}`;
}
