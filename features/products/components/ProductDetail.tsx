'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/shared/types';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [direction, setDirection] = useState(0);

  const galleryImages = product.images && product.images.length > 0
    ? product.images.map(img => img.image_url)
    : product.image_url
      ? [product.image_url]
      : [];

  const navigate = useCallback((dir: number) => {
    setDirection(dir);
    setSelectedImage((prev) => {
      const next = prev + dir;
      if (next < 0) return galleryImages.length - 1;
      if (next >= galleryImages.length) return 0;
      return next;
    });
  }, [galleryImages.length]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.x < -threshold) navigate(1);
    else if (info.offset.x > threshold) navigate(-1);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'ArrowLeft') navigate(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, navigate]);

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen relative">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 flex items-center bg-white/90 dark:bg-[#112117]/90 backdrop-blur-lg px-4 py-3 justify-between border-b border-gray-100 dark:border-gray-800 no-print">
        <Link href="/products">
          <motion.div
            whileTap={{ scale: 0.95 }}
            className="flex size-9 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </motion.div>
        </Link>
        <h2 className="text-[15px] font-bold">Product Details</h2>
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="flex size-9 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800"
        >
          <span className="material-symbols-outlined text-[20px]">share</span>
        </motion.button>
      </div>

      <main className="pb-28 lg:pb-8">
        {/* Breadcrumb */}
        <div className="px-4 py-3 max-w-7xl mx-auto breadcrumb">
          <p className="text-[11px] text-gray-400 font-medium tracking-wide">
            <Link href="/" className="hover:text-[#1A8D42]">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/products" className="hover:text-[#1A8D42]">Products</Link>
            <span className="mx-1.5">/</span>
            <span className="text-[#1A8D42]">{product.name}</span>
          </p>
        </div>

        {/* Desktop: 2-column layout */}
        <div className="max-w-7xl mx-auto lg:flex lg:gap-8 lg:px-4">

          {/* LEFT: Image Gallery */}
          <div className="lg:w-[55%] lg:sticky lg:top-20 lg:self-start">
            {/* Main Image */}
            <section className="px-4 lg:px-0">
              <div
                className="relative w-full aspect-[4/3] lg:aspect-[4/3] lg:max-h-[480px] rounded-2xl bg-white dark:bg-gray-900 shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800 cursor-pointer group"
                onClick={() => galleryImages.length > 0 && setLightboxOpen(true)}
              >
                {galleryImages.length > 0 ? (
                  <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.div
                      key={selectedImage}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ type: 'tween', duration: 0.25 }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.7}
                      onDragEnd={handleDragEnd}
                      className="absolute inset-0"
                    >
                      <Image
                        src={galleryImages[selectedImage]}
                        alt={`${product.name} - Image ${selectedImage + 1}`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        priority={selectedImage === 0}
                      />
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-gray-200 dark:text-gray-700 text-[80px]">
                      medication
                    </span>
                  </div>
                )}

                {/* Image counter badge */}
                {galleryImages.length > 1 && (
                  <div className="absolute top-3 right-3 bg-black/50 text-white text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
                    {selectedImage + 1} / {galleryImages.length}
                  </div>
                )}

                {/* Zoom hint on hover - desktop only */}
                {galleryImages.length > 0 && (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors hidden lg:flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="material-symbols-outlined text-white text-[28px] drop-shadow-lg">zoom_in</span>
                  </div>
                )}

                {/* Desktop nav arrows */}
                {galleryImages.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                      className="hidden lg:flex absolute left-3 top-1/2 -translate-y-1/2 size-10 items-center justify-center rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(1); }}
                      className="hidden lg:flex absolute right-3 top-1/2 -translate-y-1/2 size-10 items-center justify-center rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-gray-800 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {galleryImages.length > 1 && (
                <div className="flex gap-2 mt-3 justify-center lg:justify-start">
                  {galleryImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => { setDirection(index > selectedImage ? 1 : -1); setSelectedImage(index); }}
                      className={`relative w-14 h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        selectedImage === index
                          ? 'border-[#1A8D42] shadow-md shadow-[#1A8D42]/20'
                          : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                      {selectedImage !== index && (
                        <div className="absolute inset-0 bg-black/10" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Mobile dots fallback when only 1 image or as secondary indicator */}
              {galleryImages.length > 1 && (
                <div className="flex gap-1.5 mt-2 justify-center lg:hidden">
                  {galleryImages.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        selectedImage === index
                          ? 'bg-[#1A8D42] w-5'
                          : 'bg-gray-300 dark:bg-gray-600 w-1.5'
                      }`}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* RIGHT: Product Info */}
          <div className="lg:w-[45%] lg:py-0">
            <section className="px-4 pt-5 lg:px-0 lg:pt-0">
              {/* Category Chip */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1A8D42]/10 mb-3"
              >
                <span className="material-symbols-outlined text-[#1A8D42] text-[14px]">medication</span>
                <span className="text-[#1A8D42] text-[11px] font-bold uppercase">{product.category}</span>
              </motion.div>

              {/* Product Name */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="text-2xl lg:text-3xl font-extrabold text-[#111814] dark:text-white leading-tight"
              >
                {product.name}
              </motion.h1>

              {/* Composition Subtitle */}
              {product.composition && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-[#1A8D42] text-[13px] lg:text-[14px] font-medium mt-1"
                >
                  {product.composition}
                </motion.p>
              )}

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-gray-500 dark:text-gray-400 text-[13px] lg:text-[14px] leading-relaxed mt-3"
              >
                {product.full_description || product.short_description}
              </motion.p>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex gap-3 mt-5"
              >
                <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">package_2</span>
                  <p className="text-[10px] text-gray-400 mt-1">Packaging</p>
                  <p className="text-[12px] font-bold text-[#111814] dark:text-white">{product.packaging || 'N/A'}</p>
                </div>
                <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">schedule</span>
                  <p className="text-[10px] text-gray-400 mt-1">Dosage</p>
                  <p className="text-[12px] font-bold text-[#111814] dark:text-white line-clamp-1">{product.dosage || 'As directed'}</p>
                </div>
                <div className="flex-1 bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">ac_unit</span>
                  <p className="text-[10px] text-gray-400 mt-1">Storage</p>
                  <p className="text-[12px] font-bold text-[#111814] dark:text-white">Below 25°C</p>
                </div>
              </motion.div>

              {/* Ingredients Section */}
              {(product.ingredients && product.ingredients.length > 0 || product.composition) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="mt-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">science</span>
                    <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">Active Ingredients</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(product.ingredients && product.ingredients.length > 0
                      ? product.ingredients
                      : product.composition.split('+').map((ingredient) => {
                          const trimmed = ingredient.trim();
                          const match = trimmed.match(/^(.+?)\s*(\d+[\d.,]*\s*(?:mg|mcg|g|ml|iu|%|units?)?)\s*$/i);
                          return {
                            name: match ? match[1].trim() : trimmed,
                            dosage: match ? match[2].trim() : null,
                          };
                        })
                    ).map((ingredient, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        className="flex items-center gap-3 bg-gradient-to-r from-[#1A8D42]/5 to-transparent dark:from-[#1A8D42]/10 border border-[#1A8D42]/20 rounded-xl p-3 hover:border-[#1A8D42]/40 transition-colors"
                      >
                        <div className="size-9 rounded-lg bg-[#1A8D42]/10 flex items-center justify-center flex-shrink-0">
                          <span className="material-symbols-outlined text-[#1A8D42] text-[16px]">biotech</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-semibold text-[#111814] dark:text-white truncate">
                            {ingredient.name}
                          </p>
                          {ingredient.dosage && (
                            <p className="text-[11px] font-bold text-[#1A8D42]">
                              {ingredient.dosage}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Indications & Usage */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">medical_information</span>
                  <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">Indications & Usage</h3>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4">
                  <ul className="space-y-2">
                    {(product.indications ? product.indications.split('|') : [
                      product.category === 'Neuro'
                        ? 'Treatment and prevention of neurological disorders and nerve-related conditions'
                        : product.category === 'CNS'
                        ? 'Management of central nervous system disorders and related complications'
                        : 'Supports overall health and wellness as prescribed by healthcare professionals',
                      'Helps in managing nutritional deficiencies and supporting recovery',
                      'To be used as directed by a registered medical practitioner'
                    ]).map((indication, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-[#1A8D42] text-[16px] mt-0.5">check_circle</span>
                        <span className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed">
                          {indication.trim()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Side Effects & Precautions */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-orange-500 text-[18px]">warning</span>
                  <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">Precautions & Side Effects</h3>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-950/20 dark:to-yellow-950/20 rounded-xl border border-orange-200 dark:border-orange-800 p-4">
                  <ul className="space-y-2">
                    {(product.side_effects ? product.side_effects.split('|') : [
                      'Allergic Reactions: Discontinue use if you experience rash, itching, or swelling',
                      'Pregnancy & Lactation: Consult your doctor before use during pregnancy or breastfeeding',
                      'Drug Interactions: Inform your doctor about all medications you are currently taking',
                      'Storage: Keep out of reach of children. Store in a cool, dry place below 25°C'
                    ]).map((effect, index) => {
                      const parts = effect.split(':');
                      const title = parts[0]?.trim();
                      const description = parts.slice(1).join(':').trim();

                      return (
                        <li key={index} className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-orange-600 text-[16px] mt-0.5">info</span>
                          <span className="text-[12px] text-gray-700 dark:text-gray-300 leading-relaxed">
                            {title && description ? (
                              <><strong>{title}:</strong> {description}</>
                            ) : (
                              effect.trim()
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-3 pt-3 border-t border-orange-200 dark:border-orange-800">
                    <p className="text-[11px] text-orange-800 dark:text-orange-200 font-semibold">
                      ⚠️ {product.precautions || 'This is general information. Always consult a healthcare professional for specific medical advice.'}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Specifications */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-5"
              >
                <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-wide mb-3">Specifications</h3>
                <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800">
                  {product.composition && (
                    <div className="flex justify-between items-center px-4 py-3">
                      <span className="text-[12px] text-gray-500">Composition</span>
                      <span className="text-[12px] font-semibold text-[#111814] dark:text-white text-right max-w-[60%]">{product.composition}</span>
                    </div>
                  )}
                  {product.dosage && (
                    <div className="flex justify-between items-center px-4 py-3">
                      <span className="text-[12px] text-gray-500">Dosage</span>
                      <span className="text-[12px] font-semibold text-[#111814] dark:text-white text-right max-w-[60%]">{product.dosage}</span>
                    </div>
                  )}
                  {product.packaging && (
                    <div className="flex justify-between items-center px-4 py-3">
                      <span className="text-[12px] text-gray-500">Packaging</span>
                      <span className="text-[12px] font-semibold text-[#111814] dark:text-white">{product.packaging}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center px-4 py-3">
                    <span className="text-[12px] text-gray-500">Storage</span>
                    <span className="text-[12px] font-semibold text-[#111814] dark:text-white">Store below 25°C</span>
                  </div>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-3 mt-6 no-print"
              >
                <a
                  href={`https://wa.me/918769565487?text=${encodeURIComponent(`Hi, I'm interested in *${product.name}*${product.composition ? `\n\nComposition: ${product.composition}` : ''}\n\nPlease provide more details about this product.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#1A8D42] hover:bg-[#157435] py-3.5 rounded-xl text-white font-bold text-[13px] flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#1A8D42]/20"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  WhatsApp Inquiry
                </a>
                <button
                  onClick={() => window.print()}
                  className="flex-1 border-2 border-gray-200 dark:border-gray-700 hover:border-[#1A8D42] py-3.5 rounded-xl text-[#111814] dark:text-white font-bold text-[13px] flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  Download PDF
                </button>
              </motion.div>

              {/* Print-only Footer */}
              <div className="hidden print:block mt-8 pt-6 border-t border-gray-200">
                <p className="text-[11px] text-gray-500 text-center">
                  For more information, visit our website or contact us at +91 7220021122
                </p>
                <p className="text-[10px] text-gray-400 text-center mt-2">
                  © {new Date().getFullYear()} Petricore Wellness. All rights reserved.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Related Products - Full width below */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 max-w-7xl mx-auto related-products"
          >
            <div className="px-4 flex items-center justify-between mb-4">
              <h3 className="text-[15px] font-bold text-[#111814] dark:text-white">Related Products</h3>
              <Link href="/products" className="text-[12px] text-[#1A8D42] font-semibold">View All</Link>
            </div>
            <div className="flex gap-3 overflow-x-auto px-4 pb-4 no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible">
              {relatedProducts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <Link href={`/products/${item.slug || item.id}`}>
                    <div className="w-[130px] lg:w-full bg-white dark:bg-gray-900 rounded-xl p-2.5 border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
                      <div className="relative w-full aspect-square rounded-lg bg-gray-50 dark:bg-gray-800 overflow-hidden mb-2">
                        {item.image_url ? (
                          <Image
                            src={item.image_url}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 130px, 25vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-gray-300 text-[28px]">medication</span>
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] font-bold text-[#1A8D42]">{item.category}</p>
                      <h4 className="text-[12px] font-bold text-[#111814] dark:text-white truncate">{item.name}</h4>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </main>

      {/* Floating Chat Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring' }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 lg:bottom-8 right-4 bg-[#1A8D42] size-12 rounded-full flex items-center justify-center text-white shadow-xl shadow-[#1A8D42]/30 z-50 floating-chat"
      >
        <span className="material-symbols-outlined text-[22px]">chat</span>
      </motion.button>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && galleryImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col lightbox"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between px-4 py-3 flex-shrink-0">
              <span className="text-white/70 text-[13px] font-medium">
                {selectedImage + 1} / {galleryImages.length}
              </span>
              <button
                onClick={() => setLightboxOpen(false)}
                className="size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <span className="material-symbols-outlined text-white text-[22px]">close</span>
              </button>
            </div>

            {/* Lightbox Image */}
            <div className="flex-1 relative overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={selectedImage}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'tween', duration: 0.25 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.7}
                  onDragEnd={handleDragEnd}
                  className="absolute inset-0 flex items-center justify-center px-4"
                >
                  <div className="relative w-full h-full max-w-4xl mx-auto">
                    <Image
                      src={galleryImages[selectedImage]}
                      alt={`${product.name} - Image ${selectedImage + 1}`}
                      fill
                      className="object-contain"
                      sizes="100vw"
                      priority
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Lightbox nav arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={() => navigate(-1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors"
                  >
                    <span className="material-symbols-outlined text-white text-[24px]">chevron_left</span>
                  </button>
                  <button
                    onClick={() => navigate(1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 size-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-colors"
                  >
                    <span className="material-symbols-outlined text-white text-[24px]">chevron_right</span>
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex gap-2 justify-center px-4 py-4 flex-shrink-0">
                {galleryImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => { setDirection(index > selectedImage ? 1 : -1); setSelectedImage(index); }}
                    className={`relative w-12 h-12 lg:w-16 lg:h-16 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImage === index
                        ? 'border-[#1A8D42] scale-110'
                        : 'border-white/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
