import type { Metadata } from 'next';
import { supabase } from '@/shared/lib/supabase';
import { ProductsClient } from '@/features/products/components/ProductsClient';
import { Navbar } from '@/features/home/components/Navbar';
import { BottomNav } from '@/features/home/components/BottomNav';

export const metadata: Metadata = {
  title: 'Our Products - Pharmaceutical Tablets & Healthcare Solutions',
  description:
    'Explore Petricor Wellness range of pharmaceutical products including PetriCobal, Petricalm, PETRIGABA, TELPET and more. Quality tablets for healthcare professionals.',
  openGraph: {
    title: 'Products | Petricor Wellness',
    description: 'Browse our complete range of pharmaceutical tablets and healthcare products.',
  },
  alternates: {
    canonical: '/products',
  },
};

async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('name');

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  return data?.map(c => c.name) || [];
}

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <>
      <Navbar />
      <ProductsClient products={products} categories={categories} />
      <BottomNav />
    </>
  );
}
