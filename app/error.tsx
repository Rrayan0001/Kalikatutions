'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-[100svh] flex flex-col items-center justify-center bg-[#F8F4EC] text-[#17120B] p-6 text-center animate-page-enter">
      <div className="max-w-md space-y-6">
        <h1 className="text-6xl font-serif font-bold text-[#b08648]">Oops</h1>
        <h2 className="text-2xl font-serif font-medium tracking-tight">Something went wrong!</h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          An unexpected error occurred while loading this page. Please try reloading or check back shortly.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <button
            onClick={() => window.location.reload()}
            className="animated-button px-6 py-3 border border-[#17120B]/20 hover:border-black text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors"
          >
            Reload Page
          </button>
          <button
            onClick={() => reset()}
            className="animated-button px-6 py-3 bg-[#17120B] text-white hover:bg-black text-sm font-semibold uppercase tracking-wider rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    </main>
  );
}
