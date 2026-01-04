"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import FlexibleMasonryGrid from "@/components/FlexibleMasonryGrid";

// Your data - make sure it matches what you actually have
const mockPhotos = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Mountain Landscape",
    price: 199
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    title: "Ocean Waves",
    price: 249
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    title: "Forest Path",
    price: 179
  }
];

export default function ExplorePage() {
  const router = useRouter();
  const [photos, setPhotos] = useState(mockPhotos);

  useEffect(() => {
    console.log("🚀 Explore page loaded");
    console.log("Photos:", photos.length);
  }, []);

  return (
    <div className="min-h-screen bg-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Explore Photos</h1>
        
        {/* Test navigation */}
        <div className="mb-8 p-6 bg-yellow-900/30 rounded-2xl border-2 border-yellow-500">
          <h2 className="text-yellow-300 font-bold mb-4">Navigation Tests</h2>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => {
                console.log("Test button clicked");
                router.push("/explore/1");
              }}
              className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700"
            >
              Test: Go to /explore/1
            </button>
            
            <a 
              href="/explore/1"
              className="px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 inline-flex items-center"
            >
              Test: Anchor tag to /explore/1
            </a>
          </div>
        </div>
        
        {/* Photo Grid */}
        <FlexibleMasonryGrid photos={photos} />
        
        {/* Debug info */}
        <div className="fixed top-4 right-4 p-4 bg-green-700 text-white rounded-lg">
          <div className="font-bold">Explore Page Active</div>
          <div className="text-sm">Check browser console</div>
        </div>
      </div>
    </div>
  );
}