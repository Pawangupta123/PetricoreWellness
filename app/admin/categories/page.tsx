import { supabase } from '@/shared/lib/supabase';
import { CategoryManager } from '@/features/admin/components/CategoryManager';

export default async function CategoriesPage() {
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  return <CategoryManager categories={data || []} />;
}
