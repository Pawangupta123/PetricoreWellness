'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/features/home/components/Navbar';
import { BottomNav } from '@/features/home/components/BottomNav';
import { Footer } from '@/shared/components/layout/Footer';

const blogPosts = [
  {
    id: '1',
    slug: 'vitamin-b12-deficiency-symptoms',
    title: 'Understanding Vitamin B12 Deficiency: Symptoms and Treatment',
    excerpt: 'Learn about the common signs of vitamin B12 deficiency, its causes, and how to address it effectively with proper supplementation and diet.',
    category: 'Nutrition',
    readTime: '5 min read',
    date: 'Feb 5, 2026',
    image: '/logo.png',
  },
  {
    id: '2',
    slug: 'managing-neuropathic-pain',
    title: 'A Complete Guide to Managing Neuropathic Pain',
    excerpt: 'Discover effective strategies for managing nerve pain, including medications, lifestyle changes, and alternative therapies.',
    category: 'Pain Management',
    readTime: '7 min read',
    date: 'Feb 3, 2026',
    image: '/logo.png',
  },
  {
    id: '3',
    slug: 'importance-calcium-bone-health',
    title: 'The Importance of Calcium for Bone Health',
    excerpt: 'Why calcium is essential for strong bones, how much you need daily, and the best sources of calcium for optimal health.',
    category: 'Bone Health',
    readTime: '6 min read',
    date: 'Feb 1, 2026',
    image: '/logo.png',
  },
  {
    id: '4',
    slug: 'anxiety-management-natural-ways',
    title: 'Natural Ways to Manage Anxiety and Stress',
    excerpt: 'Explore evidence-based natural remedies and lifestyle modifications that can help reduce anxiety and improve mental well-being.',
    category: 'Mental Health',
    readTime: '8 min read',
    date: 'Jan 30, 2026',
    image: '/logo.png',
  },
  {
    id: '5',
    slug: 'medication-safety-tips',
    title: '10 Essential Medication Safety Tips Everyone Should Know',
    excerpt: 'Important guidelines for safe medication use, storage, and management to prevent errors and adverse reactions.',
    category: 'Healthcare Tips',
    readTime: '5 min read',
    date: 'Jan 28, 2026',
    image: '/logo.png',
  },
];

const categories = ['All', 'Nutrition', 'Pain Management', 'Bone Health', 'Mental Health', 'Healthcare Tips'];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen">
      <Navbar />

      {/* Hero */}
      <header className="bg-gradient-to-br from-[#1A8D42] to-[#146E34] px-4 pt-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto"
        >
          <p className="text-white/70 text-[11px] font-medium tracking-wide mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-white">Health Blog</span>
          </p>
          <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
            Health & Wellness Blog
          </h1>
          <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
            Expert insights, health tips, and the latest information on wellness and healthcare.
          </p>
        </motion.div>
      </header>

      {/* Search & Filter */}
      <div className="px-4 -mt-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          {/* Search */}
          <div className="relative mb-4">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1A8D42] focus:border-transparent shadow-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-[12px] font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-[#1A8D42] text-white shadow-lg'
                    : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 hover:border-[#1A8D42]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Blog Grid */}
      <section className="px-4 pb-10 max-w-6xl mx-auto">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-700 text-[64px] mb-4">
              article
            </span>
            <p className="text-gray-500 text-[14px]">No articles found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative h-48 bg-gradient-to-br from-[#1A8D42]/20 to-[#146E34]/20">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-contain p-8 opacity-30 group-hover:opacity-40 transition-opacity"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#1A8D42] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-3 text-[11px] text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                        {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-[16px] font-bold text-[#111814] dark:text-white mb-2 line-clamp-2 group-hover:text-[#1A8D42] transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-[#1A8D42] font-semibold text-[12px] group-hover:gap-3 transition-all">
                      <span>Read More</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="px-4 pb-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#1A8D42] to-[#146E34] rounded-xl p-6 lg:p-8 text-center"
        >
          <h3 className="text-white text-[20px] lg:text-[24px] font-bold mb-2">
            Stay Updated with Health Tips
          </h3>
          <p className="text-white/80 text-[13px] mb-6">
            Subscribe to our newsletter for the latest health articles and wellness insights.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-[#1A8D42] font-bold text-[13px] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </section>

      <Footer />
      <BottomNav />
    </div>
  );
}
