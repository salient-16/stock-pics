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

  return (
    <div className="relative"> {/* Wrapper for debug */}
      {/* DEBUG OVERLAY - ALWAYS VISIBLE */}
      <div className="absolute -top-8 left-0 px-2 py-1 bg-red-900 text-white text-xs rounded z-50">
        LikeButton Rendered
      </div>
      
      <button
        onClick={() => {
          const newLiked = !liked;
          setLiked(newLiked);
          setLikes(prev => newLiked ? prev + 1 : prev - 1);
        }}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition border-4 border-yellow-500 shadow-lg"
      >
        <span className="text-xl">{liked ? "❤️" : "🤍"}</span>
        <span className="font-bold text-lg">{likes} Likes</span>
      </button>
    </div>
  );
}