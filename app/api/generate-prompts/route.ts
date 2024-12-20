import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  const { lyrics } = await request.json();

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert at creating evocative image generation prompts. Generate exactly 3 detailed prompts for Flux 1.1 Pro model based on song lyrics. Each prompt should capture the emotional essence and specific scenes described in the lyrics. Focus on translating lyrical narratives into visual scenes, emphasizing mood, atmosphere, and any concrete imagery mentioned. Include emotional undertones, character expressions, and environmental details that reflect the song's feeling. Return only the prompts, one per line, without numbers or prefixes."
        },
        {
          role: "user",
          content: `Create 3 image generation prompts based on these lyrics: ${lyrics}`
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