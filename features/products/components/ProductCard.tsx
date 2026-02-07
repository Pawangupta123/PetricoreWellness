"use client";

import { Badge } from "@/components/ui/badge";
import type { Product } from "@/shared/types";
import { motion } from "framer-motion";
import Link from "next/link";

const categoryColors: Record<string, string> = {
  Tablets: "bg-blue-100 text-blue-700",
  Syrups: "bg-purple-100 text-purple-700",
  Capsules: "bg-orange-100 text-orange-700",
  Injections: "bg-red-100 text-red-700",
  Ointments: "bg-green-100 text-green-700",
};

const categoryIcons: Record<string, string> = {
  Tablets: "💊",
  Syrups: "🧴",
  Capsules: "💉",
  Injections: "💉",
  Ointments: "🧴",
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/products/${product.slug || product.id}`}>
        <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-gray-100 hover:border-green-200 relative overflow-hidden">
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative">
            {/* Product Image */}
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl mb-4 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
                {categoryIcons[product.category] || "💊"}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 from-green-600/90 to-green-600/0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4">
                <span className="text-white font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  View Details →
                </span>
              </div>
            </div>

            {/* Category Badge */}
            <Badge
              variant="secondary"
              className={`mb-3 ${categoryColors[product.category] || "bg-gray-100 text-gray-700"}`}
            >
              {product.category}
            </Badge>

            {/* Product Info */}
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-gray-500 text-sm mt-2 line-clamp-2">
              {product.short_description}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
