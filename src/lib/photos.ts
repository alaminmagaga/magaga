import type { ImageMetadata } from 'astro';

/** Photographs in src/assets/photos, looked up by file name (without extension). */
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

export const photos: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.[^.]+$/, ''), mod.default]),
);

export function photo(name: string): ImageMetadata {
  const img = photos[name];
  if (!img) throw new Error(`Photo "${name}" not found in src/assets/photos`);
  return img;
}
