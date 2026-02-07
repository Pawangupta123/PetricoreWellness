'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Product } from '@/shared/types';

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-8 lg:py-16">
      <div className="flex items-center justify-between px-4 lg:px-8 pb-4 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-[#111714] dark:text-white text-2xl lg:text-3xl font-extrabold leading-tight tracking-[-0.015em]"
        >
          Featured Products
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Link
            href="/products"
            className="text-primary[#1A8D42] text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
          >
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </motion.div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 lg:px-8 max-w-7xl mx-auto">
          {products.slice(0, 4).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/products/${product.slug || product.id}`}>
                <div className="flex flex-col gap-3 bg-white dark:bg-gray-900 p-3 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full group/featured">
                  <div className="relative w-full aspect-square rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
                    {product.image_url ? (
                      <>
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover/featured:scale-110"
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          quality={90}
                          priority={index === 0}
                          placeholder="blur"
                          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5ZmFmYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2UyZThlZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+"
                        />
                        {/* Shimmer loading effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-gray-300 text-5xl">
                          medication
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex w-fit items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary[#1A8D42] uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-[#111714] dark:text-white text-base font-bold leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs font-normal leading-normal line-clamp-2">
                      {product.short_description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-12 px-4"
        >
          <span className="material-symbols-outlined text-gray-300 text-6xl block mb-4">inventory_2</span>
          <p className="text-gray-500">No products yet. Coming soon!</p>
        </motion.div>
      )}
    </section>
  );
}
