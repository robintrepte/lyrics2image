import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { buildSystemPrompt, buildUserPrompt } from '@/lib/prompts';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  const { lyrics, songTitle, includeSongTitle } = await request.json();

  if (typeof lyrics !== 'string' || !lyrics.trim()) {
    return NextResponse.json({ error: 'Lyrics are required' }, { status: 400 });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: buildSystemPrompt(Boolean(includeSongTitle)),
        },
        {
          role: "user",
          content: buildUserPrompt(songTitle, lyrics),
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = completion.choices[0].message.content || '';
    const prompts = content
      .split('\n')
      .map(line => line.replace(/^\s*(?:\d+[.)]|[-*•])\s*/, '').trim())
      .filter(Boolean)
      .slice(0, 3);
    
    return NextResponse.json({ prompts });
  } catch (error) {
    console.error('OpenAI API error:', error);
    return NextResponse.json({ error: 'Failed to generate prompts' }, { status: 500 });
  }
}