import { Navbar } from '@/features/home/components/Navbar';
import { Hero } from '@/features/home/components/Hero';
import { FeaturedProducts } from '@/features/home/components/FeaturedProducts';
import { BrandValues } from '@/features/home/components/BrandValues';
import { Footer } from '@/shared/components/layout/Footer';
import { BottomNav } from '@/features/home/components/BottomNav';
import { supabase } from '@/shared/lib/supabase';

async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('featured', true)
    .limit(4);

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://petricorwellness.com';

  const featuredProductsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Featured Pharmaceutical Products by Petricor Wellness',
    itemListElement: featuredProducts.map((product, index) => ({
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
      },
    })),
  };

  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredProductsJsonLd) }}
      />
      <Navbar />
      <Hero />
      <FeaturedProducts products={featuredProducts} />
      <BrandValues />
      <Footer />
      <BottomNav />
    </div>
  );
}
