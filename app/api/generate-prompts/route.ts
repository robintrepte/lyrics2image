import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  const { lyrics, songTitle, includeSongTitle } = await request.json();

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: includeSongTitle
            ? "You are an expert at creating evocative image generation prompts. Generate exactly 3 detailed prompts for Flux 1.1 Pro model based on song lyrics. Each prompt should be instantly recognizable to fans of the song, incorporating iconic elements, memorable scenes, and distinctive imagery from the lyrics. Include specific visual references that are synonymous with the song while maintaining artistic quality. Focus on key moments, signature visuals, and memorable metaphors from the lyrics. Include emotional undertones, character expressions, and environmental details that reflect the song's feeling. Each prompt should include the song title as subtle text integrated into the scene. Return only the prompts, one per line, without numbers or prefixes."
            : "You are an expert at creating evocative image generation prompts. Generate exactly 3 detailed prompts for Flux 1.1 Pro model based on song lyrics. Each prompt should be instantly recognizable to fans of the song, incorporating iconic elements, memorable scenes, and distinctive imagery from the lyrics. Include specific visual references that are synonymous with the song while maintaining artistic quality. Focus on key moments, signature visuals, and memorable metaphors from the lyrics. Include emotional undertones, character expressions, and environmental details that reflect the song's feeling. Return only the prompts, one per line, without numbers or prefixes."
        },
        {
          role: "user",
          content: `Create 3 image generation prompts based on these lyrics from the song "${songTitle}": ${lyrics}`
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = completion.choices[0].message.content || '';
    const prompts = content.split('\n').filter(line => line.trim()).slice(0, 3);
    
    return NextResponse.json({ prompts });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate prompts' }, { status: 500 });
  }
}