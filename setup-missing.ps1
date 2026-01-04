# setup-missing.ps1
Write-Host "Creating missing files..." -ForegroundColor Cyan

# 1. Create directory
New-Item -ItemType Directory -Force -Path "app/explore/[id]" | Out-Null

# 2. Create image details page
$imagePage = @"
import { notFound } from "next/navigation";
import Image from "next/image";
import BuyButton from "@/components/BuyButton";
import LikeButton from "@/components/LikeButton";
import SaveButton from "@/components/SaveButton";

async function getPhoto(id: string) {
  const mockPhotos = [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      title: "Mountain Landscape",
      description: "Beautiful mountain landscape with sunset",
      price: 199,
      likes: 42,
      downloads: 128,
      resolution: "4K",
      format: "JPG",
      photographer: "John Doe",
      tags: ["mountain", "sunset", "nature", "landscape"]
    },
    {
      id: "2", 
      url: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
      title: "Ocean Waves",
      description: "Powerful ocean waves crashing on rocks",
      price: 249,
      likes: 86,
      downloads: 215,
      resolution: "5K", 
      format: "RAW",
      photographer: "Jane Smith",
      tags: ["ocean", "waves", "water", "nature"]
    }
  ];
  
  return mockPhotos.find(photo => photo.id === id);
}

export default async function ImagePage({ 
  params 
}: { 
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const photo = await getPhoto(id);
  
  if (!photo) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <a 
          href="/explore" 
          className="inline-flex items-center gap-2 mb-8 text-gray-400 hover:text-white transition"
        >
          ← Back to Explore
        </a>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden glass">
            <Image
              src={photo.url}
              alt={photo.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">{photo.title}</h1>
              <p className="text-gray-400">by {photo.photographer}</p>
            </div>
            
            <p className="text-gray-300">{photo.description}</p>
            
            <div className="flex flex-wrap gap-6 text-gray-300">
              <div className="text-center">
                <div className="text-2xl font-bold">{photo.likes}</div>
                <div className="text-sm">Likes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{photo.downloads}</div>
                <div className="text-sm">Downloads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{photo.resolution}</div>
                <div className="text-sm">Resolution</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{photo.format}</div>
                <div className="text-sm">Format</div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {photo.tags.map((tag) => (
                <span 
                  key={tag}
                  className="px-3 py-1 bg-gray-900 rounded-full text-sm hover:bg-gray-800 transition"
                >
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <LikeButton photoId={photo.id} initialLikes={photo.likes} />
              <SaveButton photoId={photo.id} />
              
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 transition">
                <span className="text-xl">🔗</span>
                <span>Share</span>
              </button>
              
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 transition">
                <span className="text-xl">⬇️</span>
                <span>Download</span>
              </button>
            </div>
            
            <div className="pt-8 border-t border-gray-800">
              <div className="mb-4">
                <div className="text-2xl font-bold">${photo.price}</div>
                <div className="text-gray-400">Commercial License</div>
              </div>
              
              <BuyButton photoId={photo.id} price={photo.price} />
              
              <div className="mt-6 space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Commercial Use</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>High Resolution {photo.resolution}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>No Attribution Required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
"@

$imagePage | Out-File -FilePath "app/explore/[id]/page.tsx" -Encoding UTF8
Write-Host "✅ Created app/explore/[id]/page.tsx" -ForegroundColor Green

# 3. Check components
$components = @(
  @{Name="LikeButton.tsx"; Content=@"
"use client";

import { useState } from "react";

export default function LikeButton({ 
  photoId, 
  initialLikes = 0 
}: { 
  photoId: string; 
  initialLikes?: number;
}) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);

  const handleLike = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikes(prev => newLiked ? prev + 1 : prev - 1);
  };

  return (
    <button
      onClick={handleLike}
      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 transition"
    >
      <span className="text-xl">{liked ? "❤️" : "🤍"}</span>
      <span>{likes} Likes</span>
    </button>
  );
}
"@},
  @{Name="SaveButton.tsx"; Content=@"
"use client";

import { useState } from "react";

export default function SaveButton({ photoId }: { photoId: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      onClick={() => setSaved(!saved)}
      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 transition"
    >
      <span className="text-xl">{saved ? "📌" : "📄"}</span>
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
"@}
)

foreach ($comp in $components) {
  $path = "components/$($comp.Name)"
  if (-not (Test-Path $path)) {
    $comp.Content | Out-File -FilePath $path -Encoding UTF8
    Write-Host "✅ Created $path" -ForegroundColor Green
  } else {
    Write-Host "✓ $path already exists" -ForegroundColor Cyan
  }
}

Write-Host "`n=== Restart Server ===" -ForegroundColor Yellow
Write-Host "Please restart your dev server: Ctrl+C then npm run dev" -ForegroundColor White