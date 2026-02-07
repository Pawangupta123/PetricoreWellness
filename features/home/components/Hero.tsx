"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "30+", label: "Products" },
  { value: "50+", label: "Distributors" },
  { value: "20+", label: "Years Experience" },
];

export function Hero() {
  return (
    <header className="@container hero-container">
      <div className="p-0 sm:p-4">
        <div
          className="flex min-h-[520px] lg:min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat sm:gap-8 sm:rounded-xl items-start justify-end px-6 pb-12 sm:px-10 relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAiRxYQfdaRCnUVompZkiDGrdIjoIxNOsqI4I3LGeZpghyJyetAgjJxysxDWIg2aWev3qA0y5myd8Ztnin8swepguyUBa-w0QSaj_wgday3An16V1VwGH90FlTtMbg-AYFGY5__dETaDYsZSCOgnk1MiNTr6ft2T3SRFpQk3TPZHNWAqWF3hH-cRuPhiJ8kaPY9WQL83HnvRWzwgwtwpcyDzcnXwwfqf_EBKBWCryxFMf_pZFfnP0YfD4BZfZGEKpdVKSQ3EBYI05BN")`,
          }}
        >
          <div className="flex flex-col gap-3 text-left max-w-[600px]">
            {/* WHO-GMP Certification Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30"
            >
              <span className="material-symbols-outlined text-[#1A8D42] bg-white rounded-full p-1 text-[18px]">
                verified
              </span>
              <span className="text-white text-sm font-bold uppercase tracking-wide">
                WHO-GMP Certified
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl lg:text-6xl"
            >
              Quality Healthcare Products for Better Life
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/90 text-base font-normal leading-relaxed sm:text-lg"
            >
              Your trusted partner in innovative pharmaceutical solutions and
              global health excellence.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-row gap-3 w-full sm:w-auto"
          >
            <Link
              href="/products"
              className="flex flex-1 sm:flex-none min-w-0 sm:min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-11 sm:h-12 px-4 sm:px-6 bg-[#1A8D42] text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#157435] hover:scale-105 transition-all shadow-lg"
            >
              <span className="truncate">Explore Products</span>
            </Link>
            <Link
              href="/contact"
              className="flex flex-1 sm:flex-none min-w-0 sm:min-w-[140px] cursor-pointer items-center justify-center rounded-lg h-11 sm:h-12 px-4 sm:px-6 border-2 border-white/40 bg-white/10 text-white text-sm sm:text-base font-bold leading-normal tracking-[0.015em] backdrop-blur-sm hover:bg-white/20 hover:scale-105 transition-all"
            >
              <span className="truncate">Contact Us</span>
            </Link>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex gap-8 mt-4"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-white text-2xl sm:text-3xl font-black">
                  {stat.value}
                </p>
                <p className="text-white/70 text-xs sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </header>
  );
}
