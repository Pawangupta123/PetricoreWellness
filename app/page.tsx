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

  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProducts products={featuredProducts} />
      <BrandValues />
      <Footer />
      <BottomNav />
    </div>
  );
}
