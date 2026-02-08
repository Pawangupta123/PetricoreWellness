'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Category {
  id: string;
  name: string;
}

interface CategoryManagerProps {
  categories: Category[];
}

export function CategoryManager({ categories: initialCategories }: CategoryManagerProps) {
  const [categories, setCategories] = useState(initialCategories);
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    if (!newName.trim()) return;
    setAdding(true);

    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName.trim() }),
      });

      if (res.ok) {
        const { category } = await res.json();
        setCategories((prev) => [...prev, category]);
        setNewName('');
      }
    } catch (err) {
      console.error('Failed to add category:', err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-[#111814]">Categories</h2>
        <p className="text-[13px] text-gray-500 mt-0.5">Product categories manage karo / Vibhag</p>
      </div>

      {/* Add New */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-[14px] font-bold text-[#111814] mb-3 flex items-center gap-2">
          <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">add_circle</span>
          Add New Category / Naya Vibhag
        </h3>
        <div className="flex gap-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Category name..."
            className="flex-1 h-11 px-4 rounded-xl border border-gray-200 focus:border-[#1A8D42] outline-none text-[14px]"
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button
            onClick={handleAdd}
            disabled={adding || !newName.trim()}
            className="h-11 px-6 rounded-xl bg-[#1A8D42] hover:bg-[#157435] disabled:bg-gray-300 text-white font-bold text-[13px] transition-colors"
          >
            {adding ? 'Adding...' : 'Add'}
          </button>
        </div>
      </div>

      {/* Category List */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-[14px] font-bold text-[#111814] mb-3">
          All Categories ({categories.length})
        </h3>
        <div className="space-y-2">
          <AnimatePresence>
            {categories.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-100 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[20px]">category</span>
                  <span className="text-[14px] font-semibold text-[#111814]">{category.name}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {categories.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-8">
              No categories yet. Add one above!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
