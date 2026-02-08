export interface ValidationErrors {
  [key: string]: string;
}

export function validateProduct(data: Record<string, unknown>): { isValid: boolean; errors: ValidationErrors } {
  const errors: ValidationErrors = {};

  if (!data.name || String(data.name).trim() === '') {
    errors.name = 'Product name is required / Dawai ka naam zaroori hai';
  }

  if (!data.category || String(data.category).trim() === '') {
    errors.category = 'Category is required / Vibhag zaroori hai';
  }

  if (!data.short_description || String(data.short_description).trim() === '') {
    errors.short_description = 'Short description is required / Chhota vivaran zaroori hai';
  }

  if (data.short_description && String(data.short_description).length > 300) {
    errors.short_description = 'Max 300 characters / Zyada se zyada 300 akshar';
  }

  if (!data.composition || String(data.composition).trim() === '') {
    errors.composition = 'Composition is required / Composition zaroori hai';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
