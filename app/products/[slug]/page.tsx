import type { Metadata } from 'next';
import { supabase } from '@/shared/lib/supabase';
import { notFound } from 'next/navigation';
import { ProductDetail } from '@/features/products/components/ProductDetail';
import { Navbar } from '@/features/home/components/Navbar';
import { BottomNav } from '@/features/home/components/BottomNav';

async function getProduct(slug: string) {
  // Try by slug first, fallback to id for backwards compatibility
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    // Fallback: try by id (for old URLs)
    const { data: byId } = await supabase
      .from('products')
      .select('*')
      .eq('id', slug)
      .single();
    if (!byId) return null;
    // Fetch images for product
    const { data: images } = await supabase
      .from('product_images')
      .select('*')
      .eq('product_id', byId.id)
      .order('sort_order', { ascending: true });
    return { ...byId, images: images || [] };
  }

  // Fetch images for product
  const { data: images } = await supabase
    .from('product_images')
    .select('*')
    .eq('product_id', data.id)
    .order('sort_order', { ascending: true });

  return { ...data, images: images || [] };
}

async function getRelatedProducts(category: string, currentId: string) {
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .neq('id', currentId)
    .limit(4);

  return data || [];
}

// Pre-render all product pages at build time for SEO indexing
export async function generateStaticParams() {
  const { data: products } = await supabase
    .from('products')
    .select('slug');

  return (products || []).map((product) => ({
    slug: product.slug,
  }));
}

// Revalidate product pages every 1 hour (ISR)
export const revalidate = 3600;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  const description =
    product.short_description ||
    `${product.name} by Petricor Wellness. ${product.composition ? `Composition: ${product.composition}.` : ''} ${product.indications ? `Uses: ${product.indications.split('|').slice(0, 3).join(', ')}.` : ''} Quality pharmaceutical product.`;

  // Build rich keywords from product data
  const keywords: string[] = [
    product.name,
    `${product.name} tablet`,
    `${product.name} uses`,
    `${product.name} side effects`,
    `${product.name} composition`,
    `${product.name} price`,
    `${product.name} dosage`,
    `buy ${product.name}`,
    `${product.name} Petricor Wellness`,
    product.category,
    'Petricor Wellness',
  ];
  // Add composition keywords (e.g. "Methylcobalamin tablet")
  if (product.composition) {
    product.composition.split('+').forEach((comp: string) => {
      const trimmed = comp.trim();
      if (trimmed) {
        keywords.push(trimmed);
        keywords.push(`${trimmed} tablet`);
      }
    });
  }
  // Add indication keywords (e.g. "vitamin B12 deficiency treatment")
  if (product.indications) {
    product.indications.split('|').forEach((ind: string) => {
      const trimmed = ind.trim();
      if (trimmed) keywords.push(trimmed);
    });
  }

  return {
    title: `${product.name} - Uses, Composition, Side Effects & Dosage | Petricor Wellness`,
    description,
    keywords,
    openGraph: {
      title: `${product.name} | Petricor Wellness`,
      description,
      images: product.image_url ? [{ url: product.image_url }] : [{ url: '/logo.png' }],
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${product.name} | Petricor Wellness`,
      description,
    },
    alternates: {
      canonical: `https://petricorwellness.com/products/${product.slug || slug}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.category, product.id);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://petricorwellness.com';

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.short_description || product.full_description,
    image: product.image_url || `${siteUrl}/logo.png`,
    brand: {
      '@type': 'Brand',
      name: 'Petricor Wellness',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'Petricor Wellness',
      url: siteUrl,
    },
    category: product.category,
    url: `${siteUrl}/products/${product.slug}`,
    ...(product.composition && { additionalProperty: { '@type': 'PropertyValue', name: 'Composition', value: product.composition } }),
    ...(product.dosage && { dosageForm: product.dosage }),
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Petricor Wellness',
      },
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products` },
      { '@type': 'ListItem', position: 3, name: product.name, item: `${siteUrl}/products/${product.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <ProductDetail product={product} relatedProducts={relatedProducts} />
      <BottomNav />
    </>
  );
}
