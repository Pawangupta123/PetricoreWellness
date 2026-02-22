"use client";

import { BottomNav } from "@/features/home/components/BottomNav";
import { Navbar } from "@/features/home/components/Navbar";
import { Footer } from "@/shared/components/layout/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PrivacyContent() {
  return (
    <div className="bg-[#f6f8f7] dark:bg-[#112117] min-h-screen">
      <Navbar />

      <header className="bg-gradient-to-br from-[#1A8D42] to-[#146E34] px-4 pt-8 pb-16">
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
            <span className="text-white">Privacy Policy</span>
          </p>
          <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-white/80 text-[14px] leading-relaxed max-w-lg">
            Last updated: February 6, 2026
          </p>
        </motion.div>
      </header>

      <section className="px-4 py-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-xl p-6 lg:p-8 border border-gray-200 dark:border-gray-800 prose prose-sm dark:prose-invert max-w-none"
        >
          <h2>1. Information We Collect</h2>
          <p>
            At Petricor Wellness, we collect information that you provide
            directly to us, including:
          </p>
          <ul>
            <li>Name, email address, phone number when you contact us</li>
            <li>Business information when applying for distributorship</li>
            <li>Correspondence and communications with our team</li>
            <li>Website usage data through cookies and analytics</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide customer support</li>
            <li>Process distributor applications and business partnerships</li>
            <li>Send product information and updates (with your consent)</li>
            <li>Improve our website and services</li>
            <li>Comply with legal obligations and regulatory requirements</li>
          </ul>

          <h2>3. Information Sharing</h2>
          <p>
            We do not sell or rent your personal information to third parties.
            We may share your information:
          </p>
          <ul>
            <li>
              With authorized distributors to fulfill your product inquiries
            </li>
            <li>
              With service providers who assist in our operations (e.g., email
              services)
            </li>
            <li>When required by law or to protect our rights</li>
            <li>In connection with a business transfer or merger</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to
            protect your personal information against unauthorized access,
            alteration, disclosure, or destruction. However, no internet
            transmission is completely secure, and we cannot guarantee absolute
            security.
          </p>

          <h2>5. Cookies and Tracking</h2>
          <p>
            We use cookies and similar tracking technologies to improve user
            experience, analyze site traffic, and understand user preferences.
            You can control cookies through your browser settings.
          </p>

          <h2>6. Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt-out of marketing communications</li>
            <li>Object to processing of your personal information</li>
          </ul>

          <h2>7. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices of these external sites. We
            encourage you to review their privacy policies.
          </p>

          <h2>8. Children&apos;s Privacy</h2>
          <p>
            Our services are not directed to individuals under 18 years of age.
            We do not knowingly collect personal information from children.
          </p>

          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of any changes by posting the new policy on this page and
            updating the &quot;Last updated&quot; date.
          </p>

          <h2>10. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our data
            practices, please contact us:
          </p>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 not-prose">
            <p className="text-[13px] font-semibold text-[#111814] dark:text-white mb-2">
              Petricor Wellness
            </p>
            <p className="text-[12px] text-gray-600 dark:text-gray-400">
              A/P – Shingori, Tal – Shevgaon, Dist – Ahmednagar, Maharashtra -
              414502
            </p>
            <p className="text-[12px] text-gray-600 dark:text-gray-400">
              Email: petricorwellness@gmail.com
            </p>
            <p className="text-[12px] text-gray-600 dark:text-gray-400">
              Phone: +91 8769565487
            </p>
          </div>
        </motion.div>
      </section>

      <Footer />
      <BottomNav />
    </div>
  );
}
