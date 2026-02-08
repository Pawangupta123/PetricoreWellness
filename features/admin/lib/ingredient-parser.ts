import type { Ingredient } from '@/shared/types';

export function parseComposition(composition: string): Ingredient[] {
  if (!composition) return [];

  return composition.split('+').map((ingredient) => {
    const trimmed = ingredient.trim();
    const match = trimmed.match(/^(.+?)\s*(\d+[\d.,]*\s*(?:mg|mcg|g|ml|iu|%|units?)?)\s*$/i);
    return {
      name: match ? match[1].trim() : trimmed,
      dosage: match ? match[2].trim() : null,
    };
  });
}
