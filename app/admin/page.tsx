import { supabase } from '@/shared/lib/supabase';
import { ProductList } from '@/features/admin/components/ProductList';

export default async function AdminDashboard() {
  const { data: products } = await supabase
    .from('products')
    .select('*, product_images(*)')
    .order('created_at', { ascending: false });

  const { data: categoriesData } = await supabase
    .from('categories')
    .select('name');

  const categories = categoriesData?.map((c) => c.name) || [];

  return <ProductList products={products || []} categories={categories} />;
}
