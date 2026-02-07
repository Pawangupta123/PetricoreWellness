'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', icon: 'home', href: '/' },
  { name: 'Products', icon: 'inventory_2', href: '/products' },
  { name: 'About', icon: 'info', href: '/about' },
  { name: 'Contact', icon: 'call', href: '/contact' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#112117]/80 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 px-6 py-3 pb-8 lg:hidden">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 ${
                isActive ? 'text-[#1A8D42]' : 'text-gray-400 hover:text-[#1A8D42]'
              } transition-colors`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="text-[10px] font-bold">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
