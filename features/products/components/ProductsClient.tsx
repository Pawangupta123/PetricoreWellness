'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/shared/types';

interface ProductsClientProps {
  products: Product[];
  categories: string[];
}

export function ProductsClient({ products, categories }: ProductsClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search suggestions (top 5 matches)
  const suggestions = useMemo(() => {
    if (searchQuery.length < 2) return [];
    const query = searchQuery.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.short_description?.toLowerCase().includes(query) ||
          p.composition?.toLowerCase().includes(query)
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        searchQuery === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.short_description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.composition?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === null || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleSuggestionClick = (product: Product) => {
    setSearchQuery(product.name);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen pb-24 lg:pb-8">
      {/* Hero Header Section */}
      <header className="relative overflow-hidden pt-8 pb-12 px-4 bg-gradient-to-br from-[#1A8D42]/10 to-transparent dark:from-[#1A8D42]/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-2"
          >
            <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
              Our Products
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-base max-w-md">
              Discover our range of pharmaceutical solutions designed for professional healthcare.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Search & Filter Area */}
      <section className="px-4 -mt-6">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Enhanced Search Bar */}
          <motion.div
            ref={searchRef}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative z-20"
          >
            <div
              className={`relative rounded-2xl overflow-visible transition-all duration-300 ${
                isFocused
                  ? 'shadow-xl shadow-[#1A8D42]/15'
                  : 'shadow-lg shadow-black/5'
              }`}
            >
              {/* Search Input Container */}
              <div
                className={`relative flex items-center bg-white dark:bg-gray-800 rounded-2xl border-2 transition-all duration-300 ${
                  isFocused
                    ? 'border-[#1A8D42]'
                    : 'border-transparent'
                }`}
              >
                {/* Search Icon */}
                <div className="flex items-center justify-center w-14 h-14">
                  <motion.span
                    animate={{ scale: isFocused ? 1.1 : 1 }}
                    className={`material-symbols-outlined text-[22px] transition-colors duration-300 ${
                      isFocused ? 'text-[#1A8D42]' : 'text-gray-400'
                    }`}
                  >
                    search
                  </motion.span>
                </div>

                {/* Input */}
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(e.target.value.length >= 2);
                  }}
                  onFocus={() => {
                    setIsFocused(true);
                    if (searchQuery.length >= 2) setShowSuggestions(true);
                  }}
                  onBlur={() => setIsFocused(false)}
                  className="flex-1 h-14 pr-4 bg-transparent text-[15px] font-medium text-[#111814] dark:text-white placeholder:text-gray-400 outline-none"
                  placeholder="Search products, compositions..."
                />

                {/* Clear Button */}
                <AnimatePresence>
                  {searchQuery && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={clearSearch}
                      className="flex items-center justify-center w-10 h-10 mr-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px] text-gray-500 dark:text-gray-400">
                        close
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Suggestions Dropdown */}
              <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 dark:border-gray-700 overflow-hidden z-50"
                  >
                    <div className="p-2">
                      <p className="px-3 py-2 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                        Suggestions
                      </p>
                      {suggestions.map((product, index) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            href={`/products/${product.slug || product.id}`}
                            onClick={() => handleSuggestionClick(product)}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
                          >
                            {/* Product Thumbnail */}
                            <div className="relative w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 overflow-hidden flex-shrink-0">
                              {product.image_url ? (
                                <Image
                                  src={product.image_url}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                  sizes="40px"
                                  quality={85}
                                  placeholder="blur"
                                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9IiNlNWU3ZWIiLz48L3N2Zz4="
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <span className="material-symbols-outlined text-gray-400 text-[18px]">
                                    medication
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Product Info */}
                            <div className="flex-1 min-w-0">
                              <p className="text-[14px] font-semibold text-[#111814] dark:text-white truncate group-hover:text-[#1A8D42] transition-colors">
                                {product.name}
                              </p>
                              <p className="text-[12px] text-gray-500 truncate">
                                {product.composition || product.short_description}
                              </p>
                            </div>

                            {/* Category Badge */}
                            <span className="px-2 py-1 text-[10px] font-bold uppercase rounded-md bg-[#1A8D42]/10 text-[#1A8D42]">
                              {product.category}
                            </span>

                            {/* Arrow */}
                            <span className="material-symbols-outlined text-gray-300 group-hover:text-[#1A8D42] text-[18px] transition-colors">
                              arrow_forward
                            </span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>

                    {/* View All Results */}
                    {suggestions.length >= 5 && (
                      <div className="border-t border-gray-100 dark:border-gray-700 p-2">
                        <button
                          onClick={() => setShowSuggestions(false)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 text-[13px] font-semibold text-[#1A8D42] hover:bg-[#1A8D42]/5 rounded-xl transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px]">grid_view</span>
                          View all {filteredProducts.length} results
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Search Tags */}
            <AnimatePresence>
              {!searchQuery && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-2 mt-3 flex-wrap"
                >
                  <span className="text-[11px] text-gray-400 font-medium">Popular:</span>
                  {['PetriCobal', 'PETRIGABA', 'TELPET', 'Petricalm'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setSearchQuery(tag);
                        setShowSuggestions(true);
                      }}
                      className="text-[11px] font-medium text-[#1A8D42] hover:text-[#157435] transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Horizontal Chips (Category Filters) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 overflow-x-auto pb-2 no-scrollbar"
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl px-5 transition-all ${
                selectedCategory === null
                  ? 'bg-[#1A8D42] text-white shadow-md shadow-[#1A8D42]/20'
                  : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-[#1A8D42]/50'
              }`}
            >
              <span className="text-sm font-semibold leading-normal">All</span>
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl px-5 transition-all ${
                  selectedCategory === category
                    ? 'bg-[#1A8D42] text-white shadow-md shadow-[#1A8D42]/20'
                    : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-[#1A8D42]/50'
                }`}
              >
                <span className="text-sm font-medium leading-normal">{category}</span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-500 dark:text-gray-400 text-sm mb-6"
        >
          Showing {filteredProducts.length} of {products.length} products
        </motion.p>

        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div
              key="products"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <Link href={`/products/${product.slug || product.id}`}>
                    <div className="glass-card flex flex-col p-4 rounded-xl shadow-xl shadow-black/[0.03] h-full cursor-pointer group/card">
                      <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900/50 dark:to-gray-800/50">
                        {product.image_url ? (
                          <>
                            <Image
                              src={product.image_url}
                              alt={product.name}
                              fill
                              className="object-cover transition-transform duration-300 group-hover/card:scale-110"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              quality={90}
                              priority={index < 4}
                              placeholder="blur"
                              blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y5ZmFmYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2UyZThlZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSJ1cmwoI2cpIi8+PC9zdmc+"
                            />
                            {/* Loading skeleton overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                          </>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="material-symbols-outlined text-gray-300 text-6xl">
                              medication
                            </span>
                          </div>
                        )}
                        <span className="absolute top-2 left-2 px-2 py-1 bg-[#1A8D42]/20 text-[#1A8D42] text-[10px] font-bold uppercase tracking-wider rounded backdrop-blur-sm">
                          {product.category}
                        </span>
                      </div>
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-[#111714] dark:text-white text-lg font-bold leading-tight">
                          {product.name}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-4 line-clamp-2">
                          {product.short_description}
                        </p>
                        <div className="mt-auto w-full bg-[#1A8D42] hover:bg-[#1A8D42]/90 text-white font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                          View Details
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <span className="material-symbols-outlined text-gray-300 text-7xl block mb-4">
                search_off
              </span>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No products found
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Try adjusting your search or filter to find what you&apos;re looking for.
              </p>
              <button
                onClick={clearSearch}
                className="mt-4 px-6 py-2.5 bg-[#1A8D42] text-white font-semibold rounded-lg hover:bg-[#157435] transition-colors"
              >
                Clear Search
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
