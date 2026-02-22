"use client";

import { BottomNav } from "@/features/home/components/BottomNav";
import { Navbar } from "@/features/home/components/Navbar";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const contactInfo = [
  {
    icon: "location_on",
    label: "Address",
    value:
      "A/P – Shingori, Tal – Shevgaon, Dist. – Ahmednagar, Maharashtra, PIN – 414502",
  },
  {
    icon: "call",
    label: "Phone",
    value: "+91 8769565487",
    href: "tel:+91 8769565487",
  },
  {
    icon: "mail",
    label: "Email",
    value: "info@petricorepharma.com",
    href: "mailto:info@petricorepharma.com",
  },
  { icon: "schedule", label: "Hours", value: "Mon - Fri: 9AM - 6PM" },
];

const quickLinks = [
  {
    icon: "inventory_2",
    label: "Product Inquiry",
    desc: "Ask about our products",
  },
  { icon: "handshake", label: "Partnership", desc: "Become a distributor" },
  { icon: "support_agent", label: "Support", desc: "Get help & assistance" },
];

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header className="bg-gradient-to-br from-[#1A8D42] to-[#146E34] px-4 pt-8 pb-12">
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
            <span className="text-white">Contact</span>
          </p>
          <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
            Get in Touch
          </h1>
          <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond as soon as possible.
          </p>
        </motion.div>
      </header>

      {/* Quick Links */}
      <section className="px-4 -mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-7xl mx-auto grid grid-cols-3 gap-2 lg:gap-4"
        >
          {quickLinks.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-900 rounded-xl p-3 lg:p-4 text-center shadow-lg border border-gray-100 dark:border-gray-800 cursor-pointer hover:border-[#1A8D42]/50 transition-colors"
            >
              <span className="material-symbols-outlined text-[#1A8D42] text-[20px] lg:text-[24px]">
                {item.icon}
              </span>
              <p className="text-[#111814] dark:text-white text-[11px] lg:text-[13px] font-bold mt-1">
                {item.label}
              </p>
              <p className="text-gray-500 text-[9px] lg:text-[11px] hidden sm:block">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 lg:grid lg:grid-cols-5 lg:gap-8">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <h2 className="text-[18px] font-bold text-[#111814] dark:text-white mb-1">
              Send a Message
            </h2>
            <p className="text-gray-500 text-[12px] mb-5">
              Fill out the form and we'll get back to you shortly.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="size-16 bg-[#1A8D42]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-[#1A8D42] text-[32px]">
                    check_circle
                  </span>
                </div>
                <h3 className="text-[16px] font-bold text-[#111814] dark:text-white mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-500 text-[13px]">
                  We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-4 text-[#1A8D42] text-[13px] font-semibold"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none text-[13px] focus:ring-2 focus:ring-[#1A8D42] outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none text-[13px] focus:ring-2 focus:ring-[#1A8D42] outline-none"
                      placeholder="Phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none text-[13px] focus:ring-2 focus:ring-[#1A8D42] outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                    Subject
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none text-[13px] focus:ring-2 focus:ring-[#1A8D42] outline-none"
                  >
                    <option value="">Select a topic</option>
                    <option value="product">Product Inquiry</option>
                    <option value="partnership">
                      Partnership/Distribution
                    </option>
                    <option value="support">Customer Support</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none text-[13px] focus:ring-2 focus:ring-[#1A8D42] outline-none resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                {error && (
                  <div className="bg-red-50 text-red-600 text-[13px] px-4 py-3 rounded-xl border border-red-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1A8D42] hover:bg-[#157435] disabled:opacity-50 text-white font-bold text-[13px] py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[18px]">
                        progress_activity
                      </span>
                      Sending...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[18px]">
                        send
                      </span>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Contact Info Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 mt-6 lg:mt-0 space-y-4"
        >
          {/* Contact Details */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <h3 className="text-[15px] font-bold text-[#111814] dark:text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="size-10 bg-[#1A8D42]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-[#1A8D42] text-[18px]">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[13px] text-[#111814] dark:text-white font-medium hover:text-[#1A8D42]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[13px] text-[#111814] dark:text-white font-medium">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800">
            <h3 className="text-[15px] font-bold text-[#111814] dark:text-white mb-3">
              Follow Us
            </h3>
            <div className="flex gap-2">
              {["facebook", "instagram", "linkedin", "twitter"].map(
                (social) => (
                  <button
                    key={social}
                    className="size-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#1A8D42]/10 hover:text-[#1A8D42] transition-colors"
                  >
                    <span className="text-[14px] font-bold uppercase">
                      {social[0]}
                    </span>
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl h-[150px] flex items-center justify-center">
            <div className="text-center">
              <span className="material-symbols-outlined text-gray-400 text-[32px]">
                map
              </span>
              <p className="text-gray-500 text-[11px] mt-1">View on Maps</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom padding for mobile nav */}
      <div className="h-20 lg:h-0" />
      <BottomNav />
    </div>
  );
}
