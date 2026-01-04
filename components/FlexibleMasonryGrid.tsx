"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface Photo {
  id: string;
  title: string;
  price: number;
  url?: string;
  imageUrl?: string;
  image?: string;
}

interface FlexibleMasonryGridProps {
  photos: Photo[];
}

export default function FlexibleMasonryGrid({ photos }: FlexibleMasonryGridProps) {
  const router = useRouter();

  const getImageUrl = (photo: Photo): string => {
    return photo.imageUrl || photo.url || photo.image || "/placeholder.jpg";
  };

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
      {photos.map((photo) => (
        <button
          key={photo.id}
          onClick={() => {
            console.log("🖱️ Clicked:", photo.id);
            router.push(`/explore/${photo.id}`);
          }}
          className="block mb-6 break-inside-avoid w-full text-left group"
        >
          <div className="rounded-xl overflow-hidden bg-gray-900 hover:scale-[1.02] transition-transform duration-300">
            <div className="relative w-full h-64">
              <Image
                src={getImageUrl(photo)}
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
              <div className="text-xs text-blue-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                Click to view →
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}