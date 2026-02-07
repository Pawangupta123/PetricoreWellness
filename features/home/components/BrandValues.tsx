'use client';

import { motion } from 'framer-motion';

const values = [
  {
    icon: 'verified_user',
    title: 'Quality Assurance',
    description: 'Rigorous testing at every stage of production for maximum efficacy.',
  },
  {
    icon: 'stethoscope',
    title: 'Trusted by Doctors',
    description: 'Prescribed by leading medical professionals worldwide.',
  },
  {
    icon: 'biotech',
    title: 'Research-Driven',
    description: 'Utilizing breakthrough science to solve complex health challenges.',
  },
  {
    icon: 'volunteer_activism',
    title: 'Customer Care',
    description: 'A dedicated team committed to your health journey.',
  },
];

export function BrandValues() {
  return (
    <section className="py-8 lg:py-16 bg-white dark:bg-[#112117]/50">
      <div className="px-4 lg:px-8 mb-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#111714] dark:text-white text-2xl lg:text-3xl font-extrabold leading-tight tracking-[-0.015em]"
        >
          Our Brand Values
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 dark:text-gray-400 text-sm mt-1"
        >
          Guided by science, committed to humanity.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 px-4 lg:px-8 max-w-7xl mx-auto">
        {values.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="flex items-start gap-4 p-4 lg:p-6 rounded-xl bg-[#f6f8f7] dark:bg-gray-900 border border-gray-100 dark:border-gray-800 cursor-default"
          >
            <motion.div
              whileHover={{ rotate: 10 }}
              className="flex-shrink-0 size-12 lg:size-14 flex items-center justify-center rounded-lg bg-[#1A8D42]/10"
            >
              <span className="material-symbols-outlined text-[#1A8D42] text-3xl lg:text-4xl">
                {value.icon}
              </span>
            </motion.div>
            <div>
              <h4 className="text-[#111714] dark:text-white font-bold text-lg lg:text-xl leading-tight">
                {value.title}
              </h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-normal mt-1">
                {value.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
