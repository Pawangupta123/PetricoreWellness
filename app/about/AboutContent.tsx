"use client";

import { BottomNav } from "@/features/home/components/BottomNav";
import { Navbar } from "@/features/home/components/Navbar";
import { Footer } from "@/shared/components/layout/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "10+", label: "Years" },
  { value: "30+", label: "Products" },
  { value: "20+", label: "Distributors" },
  { value: "5M+", label: "Patients" },
];

const values = [
  { icon: "science", title: "Research", desc: "Cutting-edge R&D facilities" },
  { icon: "verified", title: "Quality", desc: "WHO-GMP certified" },
  { icon: "handshake", title: "Trust", desc: "Trusted by healthcare pros" },
  { icon: "eco", title: "Sustainable", desc: "Eco-friendly practices" },
];

const timeline = [
  {
    year: "2014",
    title: "Founded",
    desc: "Started with a vision for better healthcare",
  },
  { year: "2017", title: "WHO-GMP", desc: "Achieved WHO-GMP certification" },
  { year: "2020", title: "Expansion", desc: "Expanded to 10+ states" },
  { year: "2024", title: "Innovation", desc: "Launched 100+ new formulations" },
];

export default function AboutContent() {
  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="bg-gradient-to-br from-[#1A8D42] to-[#146E34] px-4 pt-8 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto"
          >
            <p className="text-white/70 text-[11px] font-medium tracking-wide mb-4">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="mx-1.5">/</span>
              <span className="text-white">About Us</span>
            </p>
            <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
              About Petricor Wellness
            </h1>
            <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
              Pioneering healthcare innovation with quality pharmaceutical
              solutions for a healthier tomorrow.
            </p>
          </motion.div>
        </div>

        {/* Stats Cards - Overlapping */}
        <div className="px-4 -mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-7xl mx-auto grid grid-cols-4 gap-2 lg:gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 rounded-xl p-3 lg:p-4 text-center shadow-lg border border-gray-100 dark:border-gray-800"
              >
                <p className="text-[#1A8D42] text-lg lg:text-2xl font-extrabold">
                  {stat.value}
                </p>
                <p className="text-gray-500 text-[10px] lg:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </header>

      {/* Our Story */}
      <section className="px-4 py-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[#1A8D42] text-[11px] font-bold uppercase tracking-wider">
            Our Story
          </span>
          <h2 className="text-[22px] lg:text-[28px] font-extrabold text-[#111814] dark:text-white mt-1 mb-4">
            Building Trust Through Quality
          </h2>
          <div className="space-y-3 text-gray-500 dark:text-gray-400 text-[13px] leading-relaxed">
            <p>
              Founded with a vision to make quality healthcare accessible,
              Petricor Wellness has grown from a small research facility to a
              trusted name in the pharmaceutical industry.
            </p>
            <p>
              Our commitment to excellence, innovation, and patient care drives
              everything we do. We combine cutting-edge research with stringent
              quality controls to deliver products that healthcare professionals
              trust.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Values Grid */}
      <section className="px-4 pb-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {values.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-100 dark:border-gray-800"
            >
              <div className="size-10 bg-[#1A8D42]/10 rounded-lg flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-[#1A8D42] text-[20px]">
                  {item.icon}
                </span>
              </div>
              <h3 className="text-[14px] font-bold text-[#111814] dark:text-white">
                {item.title}
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Certifications Showcase */}
      <section className="px-4 py-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#1A8D42] to-[#146E34] rounded-2xl p-6 lg:p-8"
        >
          <div className="text-center mb-6">
            <h2 className="text-white text-[22px] lg:text-[28px] font-extrabold mb-2">
              Certified Excellence
            </h2>
            <p className="text-white/80 text-[13px]">
              Our commitment to quality is validated by international standards
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center hover:bg-white/20 transition-all"
            >
              <div className="size-14 mx-auto bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-white text-[28px]">
                  verified
                </span>
              </div>
              <h3 className="text-white text-[13px] font-bold mb-1">WHO-GMP</h3>
              <p className="text-white/60 text-[10px]">
                Certified Manufacturing
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center hover:bg-white/20 transition-all"
            >
              <div className="size-14 mx-auto bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-white text-[28px]">
                  shield
                </span>
              </div>
              <h3 className="text-white text-[13px] font-bold mb-1">
                ISO Certified
              </h3>
              <p className="text-white/60 text-[10px]">Quality Management</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center hover:bg-white/20 transition-all"
            >
              <div className="size-14 mx-auto bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-white text-[28px]">
                  biotech
                </span>
              </div>
              <h3 className="text-white text-[13px] font-bold mb-1">
                DCGI Approved
              </h3>
              <p className="text-white/60 text-[10px]">
                Drug Controller General
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-center hover:bg-white/20 transition-all"
            >
              <div className="size-14 mx-auto bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-white text-[28px]">
                  workspace_premium
                </span>
              </div>
              <h3 className="text-white text-[13px] font-bold mb-1">
                Excellence Award
              </h3>
              <p className="text-white/60 text-[10px]">Industry Recognition</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="px-4 py-10 bg-white dark:bg-gray-900/50 max-w-7xl mx-auto lg:mx-4 lg:rounded-2xl lg:max-w-none">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <span className="text-[#1A8D42] text-[11px] font-bold uppercase tracking-wider">
              Journey
            </span>
            <h2 className="text-[22px] font-extrabold text-[#111814] dark:text-white mt-1">
              Our Milestones
            </h2>
          </motion.div>

          <div className="space-y-4">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start"
              >
                <div className="flex-shrink-0 size-12 bg-[#1A8D42]/10 rounded-xl flex items-center justify-center">
                  <span className="text-[#1A8D42] text-[13px] font-extrabold">
                    {item.year}
                  </span>
                </div>
                <div className="flex-1 pb-4 border-b border-gray-100 dark:border-gray-800">
                  <h3 className="text-[14px] font-bold text-[#111814] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-gray-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 py-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#1A8D42] to-[#146E34] rounded-xl p-5"
          >
            <div className="size-10 bg-white/20 rounded-lg flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-white text-[20px]">
                flag
              </span>
            </div>
            <h3 className="text-white text-[16px] font-bold mb-2">
              Our Mission
            </h3>
            <p className="text-white/80 text-[13px] leading-relaxed">
              To provide affordable, high-quality pharmaceutical products that
              improve lives and make healthcare accessible to all communities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800"
          >
            <div className="size-10 bg-[#1A8D42]/10 rounded-lg flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-[#1A8D42] text-[20px]">
                visibility
              </span>
            </div>
            <h3 className="text-[#111814] dark:text-white text-[16px] font-bold mb-2">
              Our Vision
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-[13px] leading-relaxed">
              To be a globally recognized pharmaceutical company known for
              innovation, quality, and commitment to improving global health
              outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 pb-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-100 dark:bg-gray-900 rounded-xl p-6 text-center"
        >
          <h3 className="text-[18px] font-bold text-[#111814] dark:text-white mb-2">
            Want to Partner With Us?
          </h3>
          <p className="text-gray-500 text-[13px] mb-4">
            Join our network of healthcare partners and distributors.
          </p>
          <Link href="/contact">
            <button className="bg-[#1A8D42] hover:bg-[#157435] text-white font-bold text-[13px] px-6 py-3 rounded-xl transition-colors">
              Get in Touch
            </button>
          </Link>
        </motion.div>
      </section>

      <Footer />
      <BottomNav />
    </div>
  );
}
