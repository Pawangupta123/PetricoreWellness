'use client';

import { motion } from 'framer-motion';
import type { Product } from '@/shared/types';

interface StatsCardsProps {
  products: Product[];
}

export function StatsCards({ products }: StatsCardsProps) {
  const totalProducts = products.length;
  const featuredProducts = products.filter((p) => p.featured).length;
  const categories = [...new Set(products.map((p) => p.category))].length;

  const stats = [
    { icon: 'inventory_2', label: 'Total Products', value: totalProducts, color: 'bg-blue-500' },
    { icon: 'star', label: 'Featured', value: featuredProducts, color: 'bg-amber-500' },
    { icon: 'category', label: 'Categories', value: categories, color: 'bg-purple-500' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 lg:gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
        >
          <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center mb-3`}>
            <span className="material-symbols-outlined text-white text-[20px]">{stat.icon}</span>
          </div>
          <p className="text-2xl font-extrabold text-[#111814]">{stat.value}</p>
          <p className="text-[12px] text-gray-500 font-medium">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
