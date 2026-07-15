import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[100svh] flex flex-col items-center justify-center bg-[#F8F4EC] text-[#17120B] p-6 text-center animate-page-enter">
      <div className="max-w-md space-y-6">
        <h1 className="text-8xl font-serif font-bold text-[#b08648]">404</h1>
        <h2 className="text-2xl font-serif font-medium tracking-tight">Page Not Found</h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          The link you followed may be broken, or the page may have been removed. Let&apos;s get you back to learning!
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="animated-button animated-button-dark inline-block px-8 py-3 bg-[#17120B] text-white text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
