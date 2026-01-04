import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import BuyButton from "@/components/BuyButton";
import LikeButton from "@/components/LikeButton";
import SaveButton from "@/components/SaveButton";
import DownloadButton from "@/components/DownloadButton";
import Image from "next/image"; // Use Next.js Image
import Link from "next/link";

interface PhotoPageProps {
  params: { id: string };
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const photo = await prisma.photo.findUnique({
    where: { id: params.id },
    include: { user: true },
  });

  if (!photo || !photo.approved) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Back button */}
        <Link 
          href="/explore"
          className="inline-flex items-center gap-2 mb-8 text-gray-400 hover:text-white transition"
        >
          ← Back to Explore
        </Link>
        
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* IMAGE */}
          <div className="rounded-2xl overflow-hidden border-4 border-blue-500">
            <div className="relative h-[500px]">
              <Image
                src={photo.imageUrl}
                alt={photo.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* DETAILS */}
          <div className="space-y-8">
            {/* Title Section */}
            <div className="glass p-6 rounded-2xl">
              <h1 className="text-3xl font-semibold">{photo.title}</h1>
              <p className="text-zinc-400 mt-2">
                by {photo.user?.name ?? "Photographer"}
              </p>
              
              <div className="mt-6 flex items-center justify-between text-lg">
                <span>License Price</span>
                <span className="font-bold text-green-400">
                  ${photo.price}
                </span>
              </div>
            </div>
            
            {/* ACTION BUTTONS SECTION */}
            <div className="glass p-6 rounded-2xl border-4 border-red-500">
              <h2 className="text-xl font-bold mb-6">Actions</h2>
              
              {/* Button Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <LikeButton photoId={photo.id} initialLikes={0} />
                <SaveButton photoId={photo.id} />
              </div>
              
              {/* BUY BUTTON */}
              <div className="mb-6">
                <BuyButton photoId={photo.id} price={photo.price} />
              </div>
              
              {/* Download Button if exists */}
              {DownloadButton && (
                <div className="border-t border-gray-800 pt-6">
                  <DownloadButton photoId={photo.id} />
                </div>
              )}
            </div>
            
            {/* Photo Info */}
            <div className="glass p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-4">Photo Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-400">Photo ID</div>
                  <div className="font-mono text-sm">{photo.id.substring(0, 12)}...</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Status</div>
                  <div className="font-bold text-green-500">Approved ✓</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Debug overlay */}
        <div className="fixed top-4 right-4 p-4 bg-green-700 text-white rounded-lg">
          <div className="font-bold">✅ Photo Page</div>
          <div className="text-sm">Working</div>
        </div>
      </div>
    </main>
  );
}