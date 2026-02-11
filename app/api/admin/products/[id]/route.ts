import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/shared/lib/supabase-admin';
import { createSlug } from '@/features/admin/lib/slug';
import { parseComposition } from '@/features/admin/lib/ingredient-parser';

// GET: Single product
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { data, error } = await supabaseAdmin
      .from('products')
      .select('*, product_images(*)')
      .eq('id', id)
      .single();

    if (error) throw error;
    if (!data) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ product: data });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to fetch product', details: String(err) },
      { status: 500 }
    );
  }
}

// PUT: Update product
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updateData: Record<string, unknown> = {};

    if (body.name !== undefined) {
      updateData.name = body.name;
      updateData.slug = createSlug(body.name);
    }
    if (body.category !== undefined) updateData.category = body.category;
    if (body.short_description !== undefined) updateData.short_description = body.short_description;
    if (body.full_description !== undefined) updateData.full_description = body.full_description;
    if (body.composition !== undefined) {
      updateData.composition = body.composition;
      updateData.ingredients = parseComposition(body.composition);
    }
    if (body.dosage !== undefined) updateData.dosage = body.dosage;
    if (body.packaging !== undefined) updateData.packaging = body.packaging;
    if (body.featured !== undefined) updateData.featured = body.featured;
    if (body.image_url !== undefined) updateData.image_url = body.image_url;
    if (body.indications !== undefined) updateData.indications = body.indications;
    if (body.side_effects !== undefined) updateData.side_effects = body.side_effects;
    if (body.precautions !== undefined) updateData.precautions = body.precautions;
    if (body.storage_instructions !== undefined) updateData.storage_instructions = body.storage_instructions;

    const { data, error } = await supabaseAdmin
      .from('products')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    // Update product_images table if images array is provided
    if (body.images !== undefined && Array.isArray(body.images)) {
      // Delete existing product images
      await supabaseAdmin.from('product_images').delete().eq('product_id', id);

      // Insert new images
      if (body.images.length > 0) {
        const imageRecords = body.images.map((url: string, index: number) => ({
          product_id: id,
          image_url: url,
          sort_order: index,
          is_primary: index === 0,
        }));

        await supabaseAdmin.from('product_images').insert(imageRecords);
      }
    }

    return NextResponse.json({ product: data });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to update product', details: String(err) },
      { status: 500 }
    );
  }
}

// DELETE: Delete product
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Get product first (for slug to delete images)
    const { data: product } = await supabaseAdmin
      .from('products')
      .select('slug')
      .eq('id', id)
      .single();

    // Delete product images from storage
    if (product?.slug) {
      const { data: files } = await supabaseAdmin.storage
        .from('product-images')
        .list(product.slug);

      if (files && files.length > 0) {
        const paths = files.map((f) => `${product.slug}/${f.name}`);
        await supabaseAdmin.storage.from('product-images').remove(paths);
      }
    }

    // Delete product_images records
    await supabaseAdmin.from('product_images').delete().eq('product_id', id);

    // Delete product
    const { error } = await supabaseAdmin.from('products').delete().eq('id', id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to delete product', details: String(err) },
      { status: 500 }
    );
  }
}
