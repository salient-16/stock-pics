"use client";

import { useState } from "react";

export default function BuyButton({
  photoId,
  price,
}: {
  photoId: string;
  price: number;
}) {
  const [loading, setLoading] = useState(false);

  async function handleBuy() {
    setLoading(true);
    console.log("🛒 Buying:", photoId);

    try {
      // ✅ CORRECTED PATH
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoId, price }),
      });

      console.log("Response status:", res.status);
      
      if (!res.ok) {
        const text = await res.text();
        console.error("API error:", text);
        alert("Checkout failed: " + text.substring(0, 100));
        return;
      }

      const data = await res.json();
      console.log("Response data:", data);
      
      if (!data.url) {
        alert("No checkout URL received");
        return;
      }

      window.location.href = data.url;
      
    } catch (err: any) {
      console.error("Checkout error:", err);
      alert("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleBuy}
      disabled={loading}
      className="w-full py-3 rounded-xl bg-white text-black font-semibold text-lg hover:bg-zinc-200 transition disabled:opacity-50"
    >
      {loading ? "Processing..." : `Buy License — $${price}`}
    </button>
  );
}