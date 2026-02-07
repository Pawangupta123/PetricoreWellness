'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/features/home/components/Navbar';
import { BottomNav } from '@/features/home/components/BottomNav';
import { Footer } from '@/shared/components/layout/Footer';

// Sample distributor data - Replace with actual data from Supabase
const distributors = [
  {
    id: '1',
    name: 'HealthCare Distributors',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    phone: '+91 9876543210',
    email: 'mumbai@healthcare.com',
    address: 'Shop No. 12, Medical Plaza, Andheri West, Mumbai - 400001',
  },
  {
    id: '2',
    name: 'MediPlus Solutions',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    phone: '+91 9876543211',
    email: 'pune@mediplus.com',
    address: '45, Medical Complex, FC Road, Pune - 411001',
  },
  {
    id: '3',
    name: 'Wellness Pharma Dist',
    city: 'Ahmednagar',
    state: 'Maharashtra',
    pincode: '414001',
    phone: '+91 9876543212',
    email: 'nagar@wellnesspharma.com',
    address: 'Plot 23, Pharma Hub, Station Road, Ahmednagar - 414001',
  },
  {
    id: '4',
    name: 'City Medical Supplies',
    city: 'Nashik',
    state: 'Maharashtra',
    pincode: '422001',
    phone: '+91 9876543213',
    email: 'nashik@citymedical.com',
    address: 'Building 7, Medical District, College Road, Nashik - 422001',
  },
  {
    id: '5',
    name: 'Prime Pharma Distributors',
    city: 'Aurangabad',
    state: 'Maharashtra',
    pincode: '431001',
    phone: '+91 9876543214',
    email: 'aurangabad@primepharma.com',
    address: 'Shop 15-16, Pharma Market, Jalna Road, Aurangabad - 431001',
  },
  {
    id: '6',
    name: 'Shivgaon Medical Dist',
    city: 'Shevgaon',
    state: 'Maharashtra',
    pincode: '414502',
    phone: '+91 7220021122',
    email: 'shevgaon@medical.com',
    address: 'Main Market, Near Bus Stand, Shevgaon - 414502',
  },
];

export default function DistributorsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDistributors = distributors.filter(
    (dist) =>
      dist.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dist.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dist.pincode.includes(searchQuery) ||
      dist.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <span className="text-white">Find Distributors</span>
          </p>
          <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
            Find a Distributor Near You
          </h1>
          <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
            Locate authorized Petricor Wellness distributors in your area.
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
              placeholder="Search by city, pin code, or distributor name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1A8D42] focus:border-transparent shadow-lg"
            />
          </div>
          <p className="text-center text-gray-500 text-[12px] mt-3">
            {filteredDistributors.length} distributor{filteredDistributors.length !== 1 ? 's' : ''} found
          </p>
        </motion.div>
      </div>

      {/* Distributors List */}
      <section className="px-4 pb-10 max-w-5xl mx-auto">
        <AnimatePresence mode="popLayout">
          {filteredDistributors.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <span className="material-symbols-outlined text-gray-300 dark:text-gray-700 text-[64px] mb-4">
                location_off
              </span>
              <p className="text-gray-500 text-[14px] mb-2">No distributors found in this area.</p>
              <p className="text-gray-400 text-[12px]">
                Try searching with a different city or pin code.
              </p>
            </motion.div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredDistributors.map((dist, index) => (
                <motion.div
                  key={dist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="size-12 bg-[#1A8D42]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-[#1A8D42] text-[24px]">
                        store
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[15px] font-bold text-[#111814] dark:text-white mb-1 truncate">
                        {dist.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[#1A8D42] text-[12px] font-semibold">
                        <span className="material-symbols-outlined text-[14px]">location_on</span>
                        <span>{dist.city}, {dist.state}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-gray-400 text-[16px] mt-0.5 flex-shrink-0">
                        home
                      </span>
                      <p className="text-[12px] text-gray-600 dark:text-gray-400 leading-relaxed">
                        {dist.address}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-gray-400 text-[16px] flex-shrink-0">
                        mail
                      </span>
                      <a
                        href={`mailto:${dist.email}`}
                        className="text-[12px] text-gray-600 dark:text-gray-400 hover:text-[#1A8D42] transition-colors truncate"
                      >
                        {dist.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-gray-400 text-[16px] flex-shrink-0">
                        call
                      </span>
                      <a
                        href={`tel:${dist.phone}`}
                        className="text-[12px] text-gray-600 dark:text-gray-400 hover:text-[#1A8D42] transition-colors"
                      >
                        {dist.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <a
                      href={`tel:${dist.phone}`}
                      className="flex-1 bg-[#1A8D42] hover:bg-[#157435] text-white font-semibold text-[12px] py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">call</span>
                      Call Now
                    </a>
                    <a
                      href={`https://wa.me/${dist.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi, I found your contact through Petricor Wellness website. I would like to inquire about your distribution services.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border-2 border-[#1A8D42] text-[#1A8D42] font-semibold text-[12px] py-2.5 rounded-lg flex items-center justify-center gap-1.5 hover:bg-[#1A8D42] hover:text-white transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">chat</span>
                      WhatsApp
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </section>

      {/* Become a Distributor CTA */}
      <section className="px-4 pb-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#1A8D42]/10 to-transparent dark:from-[#1A8D42]/20 rounded-xl p-6 border border-[#1A8D42]/20"
        >
          <div className="flex items-start gap-4">
            <div className="size-12 bg-[#1A8D42]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[#1A8D42] text-[24px]">
                handshake
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-[18px] font-bold text-[#111814] dark:text-white mb-2">
                Interested in Becoming a Distributor?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-[13px] mb-4">
                Join our growing network of authorized distributors and help us deliver quality healthcare products across India.
              </p>
              <Link href="/contact">
                <button className="bg-[#1A8D42] hover:bg-[#157435] text-white font-bold text-[13px] px-6 py-3 rounded-xl transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
      <BottomNav />
    </div>
  );
}
