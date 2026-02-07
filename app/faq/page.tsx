'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/features/home/components/Navbar';
import { BottomNav } from '@/features/home/components/BottomNav';
import { Footer } from '@/shared/components/layout/Footer';

const faqData = {
  'Product Information': [
    {
      q: 'How should I store pharmaceutical products?',
      a: 'Store all medicines in a cool, dry place below 25°C, away from direct sunlight and moisture. Keep them out of reach of children and pets. Do not store in bathrooms or near heat sources.',
    },
    {
      q: 'What should I do if I miss a dose?',
      a: 'If you miss a dose, take it as soon as you remember. However, if it is almost time for your next dose, skip the missed dose and continue with your regular schedule. Never double the dose to make up for a missed one. Consult your doctor if you frequently miss doses.',
    },
    {
      q: 'Can I take multiple supplements together?',
      a: 'Some supplements may interact with each other or with prescription medications. Always inform your doctor about all medications and supplements you are taking. Follow your healthcare provider\'s guidance on timing and combinations.',
    },
    {
      q: 'What is the shelf life of your products?',
      a: 'Each product has a manufacturing date and expiry date printed on the packaging. Typically, our products have a shelf life of 24-36 months from the date of manufacturing when stored properly. Never use medicines past their expiry date.',
    },
  ],
  'Orders & Distribution': [
    {
      q: 'How can I order your products?',
      a: 'Our products are available through authorized distributors and pharmacies. Use our Distributor Locator to find the nearest stockist, or contact us directly for bulk orders and inquiries.',
    },
    {
      q: 'Do you offer products for export?',
      a: 'Yes, we export our products to multiple countries. For international orders and export inquiries, please contact us through the Contact page or email us at petricorwellness@gmail.com.',
    },
    {
      q: 'How can I become a distributor?',
      a: 'We are always looking for reliable distribution partners. Please fill out the contact form or reach out to us directly to discuss partnership opportunities in your region.',
    },
  ],
  'Safety & Quality': [
    {
      q: 'Are your products WHO-GMP certified?',
      a: 'Yes, all our manufacturing facilities are WHO-GMP certified, ensuring the highest standards of quality, safety, and efficacy. We adhere to strict international pharmaceutical manufacturing guidelines.',
    },
    {
      q: 'What quality checks do your products undergo?',
      a: 'Every batch undergoes rigorous testing including raw material testing, in-process quality checks, and final product testing. We test for purity, potency, dissolution, microbial content, and stability before release.',
    },
    {
      q: 'How do I report a side effect or adverse reaction?',
      a: 'If you experience any unexpected side effects, immediately consult your doctor and discontinue use if advised. You can also report adverse reactions to us at petricorwellness@gmail.com with product details and batch number.',
    },
  ],
  'General Questions': [
    {
      q: 'Do I need a prescription for your products?',
      a: 'Most of our products are prescription-only medicines and should be used under medical supervision. Some nutritional supplements may be available over-the-counter. Always consult a healthcare professional before starting any medication.',
    },
    {
      q: 'Can pregnant or breastfeeding women use your products?',
      a: 'Pregnancy and breastfeeding require special consideration. Always consult your doctor before taking any medication or supplement during pregnancy or while breastfeeding. Some products may not be suitable during these periods.',
    },
    {
      q: 'How long does it take to see results?',
      a: 'The time to see results varies depending on the product, condition being treated, and individual response. Follow your doctor\'s prescribed duration and do not discontinue medication without medical advice, even if symptoms improve.',
    },
  ],
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 dark:border-gray-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start justify-between gap-4 py-4 text-left hover:text-[#1A8D42] transition-colors group"
      >
        <span className="text-[14px] font-semibold text-[#111814] dark:text-white group-hover:text-[#1A8D42]">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="material-symbols-outlined text-[20px] text-gray-400 flex-shrink-0 mt-0.5"
        >
          add
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed pb-4">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFAQs = Object.entries(faqData).reduce((acc, [category, questions]) => {
    const filtered = questions.filter(
      (faq) =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length > 0) {
      acc[category as keyof typeof faqData] = filtered;
    }
    return acc;
  }, {} as typeof faqData);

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
            <span className="text-white">FAQs</span>
          </p>
          <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
            Frequently Asked Questions
          </h1>
          <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
            Find answers to common questions about our products, quality, and services.
          </p>
        </motion.div>
      </header>

      {/* Search Bar */}
      <div className="px-4 -mt-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1A8D42] focus:border-transparent"
            />
          </div>
        </motion.div>
      </div>

      {/* FAQ Sections */}
      <section className="px-4 pb-10 max-w-5xl mx-auto">
        {Object.keys(filteredFAQs).length === 0 ? (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-700 text-[64px] mb-4">
              search_off
            </span>
            <p className="text-gray-500 text-[14px]">No FAQs found matching your search.</p>
          </div>
        ) : (
          Object.entries(filteredFAQs).map(([category, questions], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-[#1A8D42] text-[20px]">
                  {category === 'Product Information' ? 'medication' :
                   category === 'Orders & Distribution' ? 'local_shipping' :
                   category === 'Safety & Quality' ? 'verified' : 'help'}
                </span>
                <h2 className="text-[18px] font-bold text-[#111814] dark:text-white">{category}</h2>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 px-5">
                {questions.map((faq, i) => (
                  <FAQItem key={i} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </motion.div>
          ))
        )}
      </section>

      {/* Contact CTA */}
      <section className="px-4 pb-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#1A8D42]/10 to-transparent dark:from-[#1A8D42]/20 rounded-xl p-6 border border-[#1A8D42]/20"
        >
          <h3 className="text-[18px] font-bold text-[#111814] dark:text-white mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-[13px] mb-4">
            Can't find the answer you're looking for? Our team is here to help.
          </p>
          <Link href="/contact">
            <button className="bg-[#1A8D42] hover:bg-[#157435] text-white font-bold text-[13px] px-6 py-3 rounded-xl transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">mail</span>
              Contact Us
            </button>
          </Link>
        </motion.div>
      </section>

      <Footer />
      <BottomNav />
    </div>
  );
}
