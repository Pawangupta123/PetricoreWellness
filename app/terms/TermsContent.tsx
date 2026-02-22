"use client";

import { BottomNav } from "@/features/home/components/BottomNav";
import { Navbar } from "@/features/home/components/Navbar";
import { Footer } from "@/shared/components/layout/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TermsContent() {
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
            <span className="text-white">Terms & Conditions</span>
          </p>
          <h1 className="text-white text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
            Terms & Conditions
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
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the Petricor Wellness website, you accept and
            agree to be bound by these Terms and Conditions. If you do not agree
            to these terms, please do not use our website or services.
          </p>

          <h2>2. Use of Website</h2>
          <p>
            This website is intended to provide information about Petricor
            Wellness products and services. You may use this website for lawful
            purposes only. You agree not to:
          </p>
          <ul>
            <li>
              Use the website in any way that violates applicable laws or
              regulations
            </li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with the proper functioning of the website</li>
            <li>
              Use automated systems to access the website without permission
            </li>
            <li>
              Copy, reproduce, or distribute content without authorization
            </li>
          </ul>

          <h2>3. Product Information</h2>
          <p>
            While we strive to provide accurate product information, we make no
            warranties about the completeness, reliability, or accuracy of this
            information. Product formulations and specifications may change.
            Always consult product packaging and a healthcare professional
            before use.
          </p>

          <h2>4. Medical Disclaimer</h2>
          <p>
            <strong>IMPORTANT:</strong> The information on this website is for
            informational purposes only and is not a substitute for professional
            medical advice, diagnosis, or treatment. Always seek the advice of
            your physician or qualified healthcare provider with any questions
            about a medical condition or medication.
          </p>
          <ul>
            <li>
              Do not start, stop, or change medication without consulting a
              healthcare professional
            </li>
            <li>
              Product indications and usage information are general guidelines
              only
            </li>
            <li>Individual results may vary</li>
            <li>Report adverse reactions to your doctor immediately</li>
          </ul>

          <h2>5. Orders and Distribution</h2>
          <p>
            Petricor Wellness products are distributed through authorized
            channels only. We reserve the right to:
          </p>
          <ul>
            <li>Accept or refuse orders at our discretion</li>
            <li>Modify or discontinue products without notice</li>
            <li>Verify information provided by distributors and partners</li>
            <li>Terminate distributor agreements for violations of terms</li>
          </ul>

          <h2>6. Intellectual Property</h2>
          <p>
            All content on this website, including text, graphics, logos,
            images, and software, is the property of Petricor Wellness and
            protected by intellectual property laws. Unauthorized use of our
            trademarks, logos, or content is prohibited.
          </p>

          <h2>7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, Petricor Wellness shall not
            be liable for any indirect, incidental, special, consequential, or
            punitive damages arising from:
          </p>
          <ul>
            <li>Use or inability to use our website or products</li>
            <li>Unauthorized access to or alteration of your data</li>
            <li>Third-party content or conduct on the website</li>
            <li>Any other matter relating to the website or services</li>
          </ul>

          <h2>8. Distributor Terms</h2>
          <p>Distributors and business partners must:</p>
          <ul>
            <li>
              Maintain proper licenses and permits for pharmaceutical
              distribution
            </li>
            <li>Store and handle products according to guidelines</li>
            <li>Not make unauthorized claims about products</li>
            <li>Comply with all applicable pharmaceutical regulations</li>
            <li>Maintain confidentiality of business information</li>
          </ul>

          <h2>9. Privacy</h2>
          <p>
            Your use of this website is also governed by our Privacy Policy.
            Please review our Privacy Policy to understand our practices
            regarding personal information.
          </p>

          <h2>10. Governing Law</h2>
          <p>
            These Terms and Conditions are governed by the laws of India. Any
            disputes shall be subject to the exclusive jurisdiction of the
            courts in Ahmednagar, Maharashtra.
          </p>

          <h2>11. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms and Conditions at any
            time. Changes will be effective immediately upon posting on this
            page. Your continued use of the website after changes constitutes
            acceptance of the modified terms.
          </p>

          <h2>12. Contact Information</h2>
          <p>
            For questions about these Terms and Conditions, please contact us:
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
