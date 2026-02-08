'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const menuItems = [
  { icon: 'dashboard', label: 'Dashboard', href: '/admin' },
  { icon: 'add_circle', label: 'Add Product', href: '/admin/products/new' },
  { icon: 'category', label: 'Categories', href: '/admin/categories' },
];

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <Link href="/admin" className="flex items-center gap-2" onClick={onClose}>
            <div className="w-8 h-8 bg-[#1A8D42] rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[18px]">admin_panel_settings</span>
            </div>
            <div>
              <h2 className="text-[14px] font-extrabold text-[#111814] leading-none">Petricor</h2>
              <p className="text-[10px] text-gray-400 font-medium">Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Menu Items */}
        <nav className="p-3 space-y-1">
          <p className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Menu
          </p>
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                isActive(item.href)
                  ? 'bg-[#1A8D42]/10 text-[#1A8D42]'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isActive(item.href) ? 'text-[#1A8D42]' : 'text-gray-400'
                }`}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Back to Website */}
        <div className="absolute bottom-4 left-3 right-3">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-gray-500 hover:bg-gray-50 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px] text-gray-400">language</span>
            View Website
          </Link>
        </div>
      </aside>
    </>
  );
}
