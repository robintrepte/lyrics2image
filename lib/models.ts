export const MODEL_VERSIONS = [
  'black-forest-labs/flux-1.1-pro',
  'black-forest-labs/flux-1.1-pro-ultra',
] as const;

export type ModelVersion = (typeof MODEL_VERSIONS)[number];

export const DEFAULT_MODEL: ModelVersion = 'black-forest-labs/flux-1.1-pro';

export const ASPECT_RATIOS = ['1:1', '16:9', '9:16'] as const;

export type AspectRatio = (typeof ASPECT_RATIOS)[number];

export function isModelVersion(value: unknown): value is ModelVersion {
  return typeof value === 'string' && (MODEL_VERSIONS as readonly string[]).includes(value);
}

export function isAspectRatio(value: unknown): value is AspectRatio {
  return typeof value === 'string' && (ASPECT_RATIOS as readonly string[]).includes(value);
}

export const ASPECT_RATIO_CLASSES: Record<AspectRatio, string> = {
  '1:1': 'aspect-square',
  '16:9': 'aspect-video',
  '9:16': 'aspect-[9/16]',
};
