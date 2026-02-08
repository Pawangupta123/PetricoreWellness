import { supabase } from '@/shared/lib/supabase';
import { ProductForm } from '@/features/admin/components/ProductForm';

export default async function NewProductPage() {
  const { data } = await supabase.from('categories').select('name');
  const categories = data?.map((c) => c.name) || [];

  return <ProductForm categories={categories} />;
}
