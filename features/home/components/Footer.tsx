import Image from 'next/image';
import Link from 'next/link';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Our Products', href: '/products' },
  { name: 'About Us', href: '/about' },
  { name: 'Research', href: '/research' },
];

const supportLinks = [
  { name: 'Contact', href: '/contact' },
  { name: 'FAQs', href: '/faqs' },
  { name: 'Pharmacy Portal', href: '/portal' },
  { name: 'Privacy Policy', href: '/privacy' },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-24 lg:pb-12 px-6 mt-8">
      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        {/* Brand Section */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Petricore" width={40} height={40} className="object-contain" />
            <h2 className="text-[#1A8D42] text-2xl font-black">Petricore</h2>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-[300px]">
            Empowering health through innovative pharmaceutical solutions and sustainable practices.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <h5 className="text-white font-bold text-base">Quick Links</h5>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-[#1A8D42] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="text-white font-bold text-base">Support</h5>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-[#1A8D42] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3 text-gray-400">
              <span className="material-symbols-outlined text-[#1A8D42] mt-0.5">location_on</span>
              <span className="text-sm">A/P – Shingori, Tal – Shevgaon, Dist. – Ahmednagar, Maharashtra, PIN – 414502</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <span className="material-symbols-outlined text-[#1A8D42]">mail</span>
              <span className="text-sm">info@petricorepharma.com</span>
            </div>
          </div>
          <p className="text-gray-500 text-[10px] mt-8 text-center uppercase tracking-widest">
            © 2024 Petricore Pharmaceuticals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
