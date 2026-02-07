'use client';

import { motion } from 'framer-motion';
import { Target, Eye } from 'lucide-react';

export function MissionVision() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900">
            Our{' '}
            <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              Purpose
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group"
          >
            <div className="relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full overflow-hidden">
              {/* Gradient Border Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl p-[2px]">
                <div className="absolute inset-[2px] bg-white rounded-[22px]" />
              </div>

              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="w-16 h-16 bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl flex items-center justify-center mb-6"
                >
                  <Target className="w-8 h-8 text-green-600" />
                </motion.div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To improve the quality of human life by providing innovative, safe, and effective
                  pharmaceutical products that are accessible to communities worldwide. We strive to
                  be at the forefront of healthcare solutions while maintaining the highest standards
                  of ethics and integrity.
                </p>

                <div className="mt-6 flex gap-3 flex-wrap">
                  {['Innovation', 'Accessibility', 'Quality'].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group"
          >
            <div className="relative bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full overflow-hidden">
              {/* Gradient Border Animation */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl p-[2px]">
                <div className="absolute inset-[2px] bg-white rounded-[22px]" />
              </div>

              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -10 }}
                  className="w-16 h-16 bg-gradient-to-br from-teal-100 to-green-100 rounded-2xl flex items-center justify-center mb-6"
                >
                  <Eye className="w-8 h-8 text-teal-600" />
                </motion.div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the global leader in pharmaceutical innovation, recognized for transforming
                  healthcare through breakthrough research and sustainable practices. We envision a
                  world where everyone has access to life-changing medications and treatments.
                </p>

                <div className="mt-6 flex gap-3 flex-wrap">
                  {['Leadership', 'Research', 'Sustainability'].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-teal-50 text-teal-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
