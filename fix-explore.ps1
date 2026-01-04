# fix-explore.ps1
Write-Host "Fixing explore page..." -ForegroundColor Cyan

$explorePage = @"
import Image from "next/image";
import Link from "next/link";

const mockPhotos = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "Mountain Landscape",
    photographer: "John Doe",
    price: 199,
    likes: 42
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    title: "Ocean Waves",
    photographer: "Jane Smith",
    price: 249,
    likes: 86
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    title: "Forest Path",
    photographer: "Alex Johnson",
    price: 179,
    likes: 54
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    title: "Misty Mountains",
    photographer: "Sam Wilson",
    price: 229,
    likes: 71
  }
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Explore Photos</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockPhotos.map((photo) => (
            <Link 
              key={photo.id} 
              href={`/explore/` + photo.id}
              className="group block"
            >
              <div className="glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300">
                <div className="relative h-64 md:h-72">
                  <Image
                    src={photo.url}
                    alt={photo.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
                  <p className="text-gray-400 text-sm mb-3">by {photo.photographer}</p>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-2xl font-bold">\${photo.price}</div>
                      <div className="text-sm text-gray-400">Commercial License</div>
                    </div>
                    
                    <div className="flex items-center gap-1 text-gray-400">
                      <span className="text-xl">❤️</span>
                      <span>{photo.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {mockPhotos.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">📸</div>
            <h2 className="text-2xl font-bold mb-2">No photos yet</h2>
            <p className="text-gray-400">Upload your first photo to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
"@

$explorePage | Out-File -FilePath "app/explore/page.tsx" -Encoding UTF8
Write-Host "✅ Fixed explore page" -ForegroundColor Green

Write-Host "`n=== Next Steps ===" -ForegroundColor Yellow
Write-Host "1. Restart dev server: Ctrl+C then npm run dev" -ForegroundColor White
Write-Host "2. Visit: http://localhost:3000/explore" -ForegroundColor White
Write-Host "3. Click any image to see details page" -ForegroundColor White