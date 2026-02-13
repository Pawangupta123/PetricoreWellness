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
    canonical: 'https://petricorwellness.com/products',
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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://petricorwellness.com';

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Petricor Wellness Pharmaceutical Products',
    description: 'Complete range of pharmaceutical tablets and healthcare products by Petricor Wellness.',
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        description: product.short_description || product.full_description,
        url: `${siteUrl}/products/${product.slug || product.id}`,
        image: product.image_url || `${siteUrl}/logo.png`,
        brand: {
          '@type': 'Brand',
          name: 'Petricor Wellness',
        },
        category: product.category,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Navbar />
      <ProductsClient products={products} categories={categories} />
      <BottomNav />
    </>
  );
}
