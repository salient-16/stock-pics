// app/photo/[id]/BuyButton.tsx
'use client';

import { useState } from "react";

interface Photo {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
}

interface BuyButtonProps {
  photo: Photo;
}

export default function BuyButton({ photo }: BuyButtonProps) {
  const [buyLoading, setBuyLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBuyLicense = async () => {
    try {
      setBuyLoading(true);
      setError(null);
      
      console.log("🛒 Starting checkout for photo:", photo.id);
      console.log("📊 Price:", photo.price, "→ Cents:", Math.round(photo.price * 100));
      
      // Add timeout for the fetch request
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
      
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          photoId: photo.id,
          title: photo.title,
          price: Math.round(photo.price * 100), // Convert to cents
          imageUrl: photo.imageUrl,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      
      console.log("📨 Response status:", response.status);
      
      const data = await response.json();
      
      if (!response.ok) {
        console.error("❌ API Error:", data);
        throw new Error(data.error || data.details || `HTTP error! status: ${response.status}`);
      }

      console.log("✅ Checkout data received:", data);
      
      if (data.url) {
        // Redirect to Stripe Checkout
        console.log("🔗 Redirecting to:", data.url);
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned from server');
      }
    } catch (error: any) {
      console.error('💥 Checkout error:', error);
      const errorMessage = error.name === 'AbortError' 
        ? 'Request timed out. Please try again.'
        : error.message || 'Failed to process purchase. Please try again.';
      
      setError(errorMessage);
      alert(`Checkout failed: ${errorMessage}`);
    } finally {
      setBuyLoading(false);
    }
  };

  return (
    <div className="p-6 border-t border-white/10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-left">
          <p className="text-2xl font-bold">${photo.price.toFixed(2)}</p>
          <p className="text-sm text-gray-400">License fee</p>
        </div>
        
        <div className="w-full sm:w-auto">
          <button 
            onClick={handleBuyLicense}
            disabled={buyLoading}
            className={`
              w-full px-8 py-3 
              bg-gradient-to-r from-blue-600 to-purple-600 
              text-white font-semibold rounded-full 
              transition-all duration-200
              ${buyLoading 
                ? 'opacity-70 cursor-not-allowed' 
                : 'hover:opacity-90 hover:scale-105 active:scale-95 cursor-pointer'
              }
            `}
          >
            {buyLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                Processing...
              </span>
            ) : (
              'Buy License'
            )}
          </button>
          
          {error && (
            <p className="mt-2 text-sm text-red-400 text-center">
              Error: {error}
            </p>
          )}
        </div>
      </div>
      
      {/* Security Badges */}
      <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-400 flex-wrap">
        <span className="flex items-center gap-1">🔒 Secure Payment</span>
        <span>•</span>
        <span className="flex items-center gap-1">✅ Instant Download</span>
        <span>•</span>
        <span className="flex items-center gap-1">⭐ 30-Day Guarantee</span>
      </div>
    </div>
  );
}