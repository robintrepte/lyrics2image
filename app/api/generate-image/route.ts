import { NextResponse } from 'next/server';
import Replicate from 'replicate';

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(request: Request) {
  const { prompt, aspectRatio } = await request.json();
  
  try {
    const output = await replicate.run(
      "black-forest-labs/flux-1.1-pro",
      {
        input: {
          prompt: prompt,
          aspect_ratio: aspectRatio,
          output_format: "webp",
          output_quality: 100,
          safety_tolerance: 4,
          prompt_upsampling: true,
          seed: Math.floor(Math.random() * 1000000)
        }
      }
    );

    const imageUrl = Array.isArray(output) ? output[0] : output;
    
    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Replicate API error:', error);
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}