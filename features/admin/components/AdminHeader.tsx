'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface AdminHeaderProps {
  onMenuToggle: () => void;
}

export function AdminHeader({ onMenuToggle }: AdminHeaderProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      {/* Left: Menu Toggle (mobile) */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors"
      >
        <span className="material-symbols-outlined text-[22px] text-gray-600">menu</span>
      </button>

      {/* Center: Title (mobile) */}
      <h1 className="lg:hidden text-[15px] font-bold text-[#111814]">Admin</h1>

      {/* Left: Breadcrumb (desktop) */}
      <div className="hidden lg:block">
        <p className="text-sm text-gray-500">
          Welcome to <span className="font-semibold text-[#111814]">Petricor Admin</span>
        </p>
      </div>

      {/* Right: Logout */}
      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">logout</span>
        <span className="hidden sm:inline">{loggingOut ? 'Logging out...' : 'Logout'}</span>
      </button>
    </header>
  );
}
