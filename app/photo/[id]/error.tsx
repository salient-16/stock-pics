// app/photo/[id]/error.tsx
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
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <div className="text-center glass p-8 rounded-2xl max-w-md">
        <h2 className="text-2xl font-bold text-red-400 mb-4">Something went wrong!</h2>
        <p className="text-gray-300 mb-6">
          {error.message || 'Failed to load photo details'}
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}