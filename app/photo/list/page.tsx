// app/photo/list/page.tsx
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function PhotoListPage() {
  const photos = await prisma.photo.findMany({
    take: 20,
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">All Photos in Database</h1>
        
        {photos.length === 0 ? (
          <div className="text-center py-16 glass rounded-2xl">
            <h2 className="text-2xl font-semibold mb-4">No photos found</h2>
            <p className="text-gray-400 mb-6">
              Your database is empty. Add some photos first.
            </p>
            <Link 
              href="/dashboard/upload" 
              className="inline-block px-6 py-3 bg-white text-black rounded-full font-semibold"
            >
              Upload Photos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <Link 
                key={photo.id} 
                href={`/photo/${photo.id}`}
                className="block p-4 glass rounded-xl hover:scale-[1.02] transition"
              >
                <img 
                  src={photo.imageUrl} 
                  alt={photo.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-lg font-semibold">{photo.title}</h3>
                <p className="text-gray-400 text-sm">ID: {photo.id}</p>
                <p className="text-green-400 mt-2">${photo.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}