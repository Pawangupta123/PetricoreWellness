export interface Ingredient {
  name: string;
  dosage: string | null;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  short_description: string;
  full_description: string;
  image_url: string;
  composition: string;
  dosage: string;
  packaging: string;
  featured: boolean;
  created_at: string;
  images?: ProductImage[];
  // New fields for detailed product information
  ingredients?: Ingredient[]; // Parsed from composition
  indications?: string; // Pipe-separated list
  side_effects?: string; // Pipe-separated list
  precautions?: string; // Pipe-separated list
  storage_instructions?: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  sort_order: number;
  is_primary: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
