"use client";

import { supabase } from "@/shared/lib/supabase";
import type { Product } from "@/shared/types";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type SearchProduct = Pick<
  Product,
  | "id"
  | "name"
  | "slug"
  | "category"
  | "short_description"
  | "composition"
  | "image_url"
>;

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch products when search opens
  useEffect(() => {
    if (isSearchOpen && products.length === 0) {
      const fetchProducts = async () => {
        setIsLoading(true);
        const { data } = await supabase
          .from("products")
          .select(
            "id, name, slug, category, short_description, composition, image_url",
          );
        setProducts(data || []);
        setIsLoading(false);
      };
      fetchProducts();
    }
  }, [isSearchOpen, products.length]);

  // Focus input when search opens
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  // Close on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };
    if (isSearchOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isSearchOpen]);

  // Search results
  const searchResults = useMemo(() => {
    if (searchQuery.length < 2) return [];
    const query = searchQuery.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.short_description?.toLowerCase().includes(query) ||
          p.composition?.toLowerCase().includes(query) ||
          p.category?.toLowerCase().includes(query),
      )
      .slice(0, 8);
  }, [products, searchQuery]);

  // Popular products for empty state
  const popularProducts = useMemo(() => {
    return products
      .filter((p) =>
        ["PetriCobal-CD3", "Petricalm", "PETRIGABA-ME", "TELPET-40"].some(
          (name) => p.name.includes(name),
        ),
      )
      .slice(0, 4);
  }, [products]);

  const handleProductClick = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-50 flex items-center p-4 justify-between backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "bg-white dark:bg-background--[#112117] shadow-lg shadow-black/8 border-b border-gray-100 dark:border-gray-800"
            : "bg-white/90 dark:bg-background-dark/90 border-b border-gray-100/50 dark:border-gray-800/50"
        }`}
      >
        <Link href="/" className="flex items-center gap-1.5 sm:gap-2">
          <Image
            src="/logo.png"
            alt="Petricor Wellness"
            width={68}
            height={48}
            className="object-contain w-10 h-8 sm:w-[68px] sm:h-12"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[#1B3366] text-sm sm:text-lg font-extrabold tracking-[-0.015em]">
              PETRICOR <span className="text-[#1A8D42]">WELLNESS</span>
            </span>
            <span className="text-[#1A8D42] text-[7px] sm:text-[9px] font-medium italic">
              Committed to Health
            </span>
          </div>
        </Link>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-[#111714] dark:text-white">
              search
            </span>
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors lg:hidden"
          >
            <span className="material-symbols-outlined text-[#111714] dark:text-white">
              menu
            </span>
          </button>
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 ml-4">
            <Link
              href="/"
              className="text-[#111714] dark:text-white font-medium hover:text-[#1A8D42] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-[#111714] dark:text-white font-medium hover:text-[#1A8D42] transition-colors"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-[#111714] dark:text-white font-medium hover:text-[#1A8D42] transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-[#111714] dark:text-white font-medium hover:text-[#1A8D42] transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white dark:bg-[#112117] pt-20 px-6 lg:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-medium py-3 border-b border-gray-100 dark:border-gray-800"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-medium py-3 border-b border-gray-100 dark:border-gray-800"
            >
              Products
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-medium py-3 border-b border-gray-100 dark:border-gray-800"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-medium py-3 border-b border-gray-100 dark:border-gray-800"
            >
              Contact
            </Link>
          </div>
        </div>
      )}

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={() => {
              setIsSearchOpen(false);
              setSearchQuery("");
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-2xl mx-auto mt-4 sm:mt-8 px-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Container */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-3 p-4 border-b border-gray-100 dark:border-gray-800">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[24px]">
                    search
                  </span>
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, compositions..."
                    className="flex-1 text-[16px] font-medium bg-transparent outline-none text-[#111814] dark:text-white placeholder:text-gray-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="flex items-center justify-center size-8 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px] text-gray-500">
                        close
                      </span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="text-[13px] font-semibold text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors ml-2"
                  >
                    ESC
                  </button>
                </div>

                {/* Search Results / Content */}
                <div className="max-h-[60vh] overflow-y-auto">
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <span className="material-symbols-outlined animate-spin text-[28px] text-gray-400">
                        progress_activity
                      </span>
                    </div>
                  ) : searchQuery.length >= 2 ? (
                    searchResults.length > 0 ? (
                      <div className="p-2">
                        <p className="px-3 py-2 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                          {searchResults.length} Result
                          {searchResults.length > 1 ? "s" : ""}
                        </p>
                        {searchResults.map((product, index) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
                          >
                            <Link
                              href={`/products/${product.slug || product.id}`}
                              onClick={handleProductClick}
                              className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                            >
                              {/* Thumbnail */}
                              <div className="relative w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0">
                                {product.image_url ? (
                                  <Image
                                    src={product.image_url}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                    sizes="48px"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-gray-400 text-[20px]">
                                      medication
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                <p className="text-[15px] font-semibold text-[#111814] dark:text-white truncate group-hover:text-[#1A8D42] transition-colors">
                                  {product.name}
                                </p>
                                <p className="text-[13px] text-gray-500 truncate">
                                  {product.composition ||
                                    product.short_description}
                                </p>
                              </div>

                              {/* Category */}
                              <span className="hidden sm:inline-flex px-2.5 py-1 text-[10px] font-bold uppercase rounded-lg bg-[#1A8D42]/10 text-[#1A8D42]">
                                {product.category}
                              </span>

                              {/* Arrow */}
                              <span className="material-symbols-outlined text-gray-300 group-hover:text-[#1A8D42] text-[20px] transition-colors">
                                arrow_forward
                              </span>
                            </Link>
                          </motion.div>
                        ))}

                        {/* View All Link */}
                        <div className="p-3 pt-1">
                          <Link
                            href={`/products?search=${encodeURIComponent(searchQuery)}`}
                            onClick={handleProductClick}
                            className="flex items-center justify-center gap-2 w-full py-3 text-[14px] font-semibold text-[#1A8D42] bg-[#1A8D42]/5 hover:bg-[#1A8D42]/10 rounded-xl transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              grid_view
                            </span>
                            View all products
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="py-12 text-center">
                        <span className="material-symbols-outlined text-gray-300 text-[48px] block mb-3">
                          search_off
                        </span>
                        <p className="text-gray-500 text-[15px] font-medium">
                          No products found for "{searchQuery}"
                        </p>
                        <p className="text-gray-400 text-[13px] mt-1">
                          Try a different search term
                        </p>
                      </div>
                    )
                  ) : (
                    <div className="p-4">
                      {/* Quick Links */}
                      <div className="mb-6">
                        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">
                          Quick Links
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {["All Products", "Neuro", "CNS", "Other"].map(
                            (link) => (
                              <Link
                                key={link}
                                href={
                                  link === "All Products"
                                    ? "/products"
                                    : `/products?category=${link}`
                                }
                                onClick={handleProductClick}
                                className="px-4 py-2 text-[13px] font-medium bg-gray-100 dark:bg-gray-800 hover:bg-[#1A8D42]/10 hover:text-[#1A8D42] rounded-lg transition-colors"
                              >
                                {link}
                              </Link>
                            ),
                          )}
                        </div>
                      </div>

                      {/* Popular Products */}
                      {popularProducts.length > 0 && (
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">
                            Popular Products
                          </p>
                          <div className="space-y-1">
                            {popularProducts.map((product) => (
                              <Link
                                key={product.id}
                                href={`/products/${product.slug || product.id}`}
                                onClick={handleProductClick}
                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                              >
                                <div className="relative w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0">
                                  {product.image_url ? (
                                    <Image
                                      src={product.image_url}
                                      alt={product.name}
                                      fill
                                      className="object-cover"
                                      sizes="40px"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                      <span className="material-symbols-outlined text-gray-400 text-[18px]">
                                        medication
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-[14px] font-semibold text-[#111814] dark:text-white truncate group-hover:text-[#1A8D42] transition-colors">
                                    {product.name}
                                  </p>
                                  <p className="text-[12px] text-gray-500">
                                    {product.category}
                                  </p>
                                </div>
                                <span className="material-symbols-outlined text-gray-300 group-hover:text-[#1A8D42] text-[18px] transition-colors">
                                  trending_up
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Keyboard hint */}
              <p className="text-center text-white/50 text-[12px] mt-4">
                Press{" "}
                <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white/70 font-mono">
                  ESC
                </kbd>{" "}
                to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
