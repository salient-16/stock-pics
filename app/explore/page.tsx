import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { Heart, Bookmark, Eye } from "lucide-react";
import { likePhoto, savePhoto } from "@/app/actions/photos";

export default async function ExplorePage() {
  // Fetch photos from database
  const photos = await prisma.photo.findMany({
    where: { approved: true },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      user: {
        select: {
          name: true,
        },
      },
      likes: {
        select: {
          id: true,
        },
      },
    },
  });

  console.log("🖼️ Database photos:", photos.length);

  return (
    <div className="min-h-screen bg-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Explore Photos</h1>
        
        {photos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400">No approved photos available.</p>
            <Link 
              href="/upload" 
              className="mt-4 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Upload Your First Photo
            </Link>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
            {photos.map((photo) => {
              const likesCount = (photo as any).likesCount || 0;
              const saves = (photo as any).saves || 0;
              const totalLikes = likesCount + photo.likes.length;
              
              return (
                <div key={photo.id} className="relative mb-6 break-inside-avoid group">
                  <Link href={`/explore/${photo.id}`} className="block">
                    <div className="rounded-xl overflow-hidden bg-gray-900 hover:scale-[1.02] transition-transform duration-300">
                      {/* Image */}
                      <div className="relative w-full h-64">
                        <Image
                          src={photo.imageUrl}
                          alt={photo.title || "Photo"}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                        
                        {/* Action Buttons Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-center">
                            {/* Left side - Price & Info */}
                            <div>
                              <div className="text-green-400 font-bold text-lg">
                                ${photo.price}
                              </div>
                              <div className="text-sm text-gray-300">
                                by {photo.user?.name || "Unknown"}
                              </div>
                            </div>
                            
                            {/* Right side - Action buttons */}
                            <div className="flex gap-2">
                              {/* Like Button - Server Action */}
                              <form action={likePhoto.bind(null, photo.id)}>
                                <button
                                  type="submit"
                                  className="p-2 bg-black/70 backdrop-blur-sm rounded-full hover:bg-red-500/80 transition-colors"
                                  title="Like"
                                >
                                  <Heart 
                                    className={`w-5 h-5 ${
                                      totalLikes > 0 ? 'fill-red-500 text-red-500' : 'text-white'
                                    }`} 
                                  />
                                </button>
                              </form>
                              
                              {/* Save Button - Server Action */}
                              <form action={savePhoto.bind(null, photo.id)}>
                                <button
                                  type="submit"
                                  className="p-2 bg-black/70 backdrop-blur-sm rounded-full hover:bg-blue-500/80 transition-colors"
                                  title="Save"
                                >
                                  <Bookmark 
                                    className={`w-5 h-5 ${
                                      saves > 0 ? 'fill-blue-500 text-blue-500' : 'text-white'
                                    }`} 
                                  />
                                </button>
                              </form>
                              
                              {/* Quick View - Just a button without Link */}
                              <button
                                className="p-2 bg-black/70 backdrop-blur-sm rounded-full hover:bg-purple-500/80 transition-colors"
                                title="Quick View"
                                // Remove the Link wrapper, just keep as a button
                              >
                                <Eye className="w-5 h-5 text-white" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Photo Info */}
                      <div className="p-4">
                        <p className="text-white font-medium truncate">
                          {photo.title}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              {totalLikes}
                            </span>
                            <span className="flex items-center gap-1">
                              <Bookmark className="w-4 h-4" />
                              {saves}
                            </span>
                          </div>
                          <span className="text-sm text-gray-400">
                            View →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
        
        {/* Debug info */}
        <div className="fixed top-4 right-4 p-4 bg-blue-700 text-white rounded-lg">
          <div>Photos: {photos.length}</div>
        </div>
      </div>
    </div>
  );
}