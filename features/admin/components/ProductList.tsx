'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Product } from '@/shared/types';
import { StatsCards } from './StatsCards';
import { DeleteConfirmDialog } from './DeleteConfirmDialog';

interface ProductListProps {
  products: Product[];
  categories: string[];
}

export function ProductList({ products: initialProducts, categories }: ProductListProps) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.composition?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || p.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } catch (err) {
      console.error('Delete failed:', err);
    } finally {
      setDeleting(false);
    }
  };

  const toggleFeatured = async (product: Product) => {
    try {
      await fetch(`/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !product.featured }),
      });

      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, featured: !p.featured } : p
        )
      );
    } catch (err) {
      console.error('Toggle featured failed:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Stats */}
      <StatsCards products={products} />

      {/* Header + Add Button */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-[#111814]">Products</h2>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#1A8D42] hover:bg-[#157435] text-white font-bold text-[13px] rounded-xl transition-colors shadow-lg shadow-[#1A8D42]/20"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Product
        </Link>
      </div>

      {/* Search & Filter */}
      <div className="space-y-3">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products... (Dawai dhundo)"
            className="w-full h-12 pl-12 pr-4 bg-white rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px] transition-colors"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`shrink-0 px-4 py-2 rounded-lg text-[12px] font-semibold transition-colors ${
              !selectedCategory
                ? 'bg-[#1A8D42] text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-[#1A8D42]'
            }`}
          >
            All ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-lg text-[12px] font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#1A8D42] text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#1A8D42]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <AnimatePresence mode="wait">
        {filtered.length > 0 ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                {/* Thumbnail */}
                <div className="relative w-14 h-14 lg:w-16 lg:h-16 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                  {product.image_url ? (
                    <Image
                      src={product.image_url}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-gray-300 text-[24px]">medication</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-bold text-[#111814] truncate">{product.name}</h3>
                    {product.featured && (
                      <span className="material-symbols-outlined text-amber-500 text-[16px]">star</span>
                    )}
                  </div>
                  <p className="text-[12px] text-gray-500 truncate">{product.composition || product.short_description}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#1A8D42]/10 text-[#1A8D42]">
                    {product.category}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => toggleFeatured(product)}
                    className="w-9 h-9 rounded-lg hover:bg-amber-50 flex items-center justify-center transition-colors"
                    title="Toggle Featured"
                  >
                    <span className={`material-symbols-outlined text-[18px] ${product.featured ? 'text-amber-500' : 'text-gray-300'}`}>
                      star
                    </span>
                  </button>
                  <button
                    onClick={() => router.push(`/admin/products/${product.id}/edit`)}
                    className="w-9 h-9 rounded-lg hover:bg-blue-50 flex items-center justify-center transition-colors"
                    title="Edit"
                  >
                    <span className="material-symbols-outlined text-[18px] text-blue-500">edit</span>
                  </button>
                  <button
                    onClick={() => setDeleteTarget(product)}
                    className="w-9 h-9 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined text-[18px] text-red-400">delete</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <span className="material-symbols-outlined text-gray-300 text-[60px] block mb-4">inventory_2</span>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">No products found</h3>
            <p className="text-gray-500 text-sm">Koi product nahi mila. Naya add karo!</p>
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 bg-[#1A8D42] text-white font-bold text-[13px] rounded-xl"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add First Product
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Dialog */}
      <DeleteConfirmDialog
        isOpen={!!deleteTarget}
        productName={deleteTarget?.name || ''}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
