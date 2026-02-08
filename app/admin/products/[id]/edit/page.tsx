import { supabase } from '@/shared/lib/supabase';
import { ProductForm } from '@/features/admin/components/ProductForm';
import { notFound } from 'next/navigation';

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;

  const [productResult, categoriesResult] = await Promise.all([
    supabase.from('products').select('*, product_images(*)').eq('id', id).single(),
    supabase.from('categories').select('name'),
  ]);

  if (!productResult.data) {
    notFound();
  }

  const categories = categoriesResult.data?.map((c) => c.name) || [];

  return <ProductForm product={productResult.data} categories={categories} />;
}
