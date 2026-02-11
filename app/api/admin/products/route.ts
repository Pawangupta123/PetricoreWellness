import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/shared/lib/supabase-admin';
import { createSlug } from '@/features/admin/lib/slug';
import { parseComposition } from '@/features/admin/lib/ingredient-parser';

// GET: List all products
export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from('products')
      .select('*, product_images(*)')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ products: data || [] });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to fetch products', details: String(err) },
      { status: 500 }
    );
  }
}

// POST: Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const slug = createSlug(body.name);
    const ingredients = body.composition ? parseComposition(body.composition) : [];

    const productData = {
      name: body.name,
      slug,
      category: body.category,
      short_description: body.short_description || '',
      full_description: body.full_description || '',
      composition: body.composition || '',
      dosage: body.dosage || '',
      packaging: body.packaging || '',
      featured: body.featured || false,
      image_url: body.image_url || '',
      ingredients,
      indications: body.indications || '',
      side_effects: body.side_effects || '',
      precautions: body.precautions || '',
      storage_instructions: body.storage_instructions || 'Store in a cool, dry place below 25°C. Keep out of reach of children.',
    };

    const { data, error } = await supabaseAdmin
      .from('products')
      .insert(productData)
      .select()
      .single();

    if (error) throw error;

    // Insert images into product_images table if provided
    if (body.images && Array.isArray(body.images) && body.images.length > 0) {
      const imageRecords = body.images.map((url: string, index: number) => ({
        product_id: data.id,
        image_url: url,
        sort_order: index,
        is_primary: index === 0,
      }));

      await supabaseAdmin.from('product_images').insert(imageRecords);
    }

    return NextResponse.json({ product: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to create product', details: String(err) },
      { status: 500 }
    );
  }
}
