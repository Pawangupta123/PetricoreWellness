import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f6f8f7] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <span className="material-symbols-outlined text-[#1A8D42] text-[80px] block mb-4">
          search_off
        </span>
        <h1 className="text-4xl font-extrabold text-[#1B3366] mb-2">404</h1>
        <h2 className="text-xl font-bold text-gray-800 mb-3">Page Not Found</h2>
        <p className="text-gray-500 text-sm mb-6">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="bg-[#1A8D42] hover:bg-[#157435] text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="border-2 border-[#1B3366] text-[#1B3366] font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#1B3366] hover:text-white transition-colors"
          >
            View Products
          </Link>
        </div>
      </div>
    </div>
  );
}
