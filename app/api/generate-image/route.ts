import { NextResponse } from 'next/server';
import Replicate from 'replicate';
import { isAspectRatio, isModelVersion } from '@/lib/models';

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

interface BaseInput {
  prompt: string;
  aspect_ratio: string;
  safety_tolerance: number;
}

interface ProInput extends BaseInput {
  output_format: "webp";
  output_quality: number;
  prompt_upsampling: boolean;
  seed: number;
}

interface UltraInput extends BaseInput {
  raw: boolean;
  seed: number;
  output_format: "jpg";
  image_prompt?: string;
  image_prompt_strength?: number;
}

export async function POST(request: Request) {
  const { prompt, aspectRatio, modelVersion } = await request.json();

  if (typeof prompt !== 'string' || !prompt.trim()) {
    return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
  }
  if (!isModelVersion(modelVersion)) {
    return NextResponse.json({ error: 'Unsupported model' }, { status: 400 });
  }
  if (!isAspectRatio(aspectRatio)) {
    return NextResponse.json({ error: 'Unsupported aspect ratio' }, { status: 400 });
  }

  try {
    const baseInput: BaseInput = {
      prompt,
      aspect_ratio: aspectRatio,
      safety_tolerance: 6,
    };

    let modelInput: ProInput | UltraInput;
    
    if (modelVersion === "black-forest-labs/flux-1.1-pro") {
      modelInput = {
        ...baseInput,
        output_format: "webp",
        output_quality: 100,
        prompt_upsampling: true,
        seed: Math.floor(Math.random() * 1000000)
      } as ProInput;
    } else {
      modelInput = {
        ...baseInput,
        raw: false,
        seed: Math.floor(Math.random() * 1000000),
        output_format: "jpg",
      } as UltraInput;
    }

    const output = await replicate.run(
      modelVersion,
      {
        input: modelInput
      }
    );

    const imageUrl = Array.isArray(output) ? output[0] : output;
    
    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Replicate API error:', error);
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}