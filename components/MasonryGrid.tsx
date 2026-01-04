"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

// Update interface to match YOUR data structure
interface Photo {
  id: string;
  title: string;
  url: string; // ⬅️ Changed from imageUrl to url
  price: number;
}

interface SimpleMasonryGridProps {
  photos: Photo[];
}

export default function SimpleMasonryGrid({ photos }: SimpleMasonryGridProps) {
  const router = useRouter();

  return (
    <>
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
        {photos.map((photo) => (
          <button
            key={photo.id}
            onClick={() => {
              console.log("Navigating to:", `/photo/[id]${photo.id}`);
              router.push(`/photo/[id]${photo.id}`);
            }}
            className="block mb-6 break-inside-avoid w-full text-left"
          >
            <div className="rounded-xl overflow-hidden bg-gray-900 hover:scale-[1.02] transition-transform duration-300">
              <div className="relative w-full h-64">
                <Image
                  src={photo.url} // ⬅️ Changed from photo.imageUrl to photo.url
                  alt={photo.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <p className="text-white font-medium">{photo.title}</p>
                <div className="text-green-400 font-semibold">
                  ${photo.price.toFixed(2)}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {/* Navigation test */}
      <div className="fixed top-4 left-4 p-4 bg-green-600 text-white rounded-lg">
        <div className="font-bold">Grid Loaded: {photos.length} photos</div>
        <button 
          onClick={() => router.push("/explore/1")}
          className="mt-2 px-4 py-2 bg-blue-600 rounded"
        >
          Test Go to /explore/1
        </button>
      </div>
    </>
  );
}