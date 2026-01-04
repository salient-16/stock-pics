"use client";

import { useState } from "react";

export default function SaveButton({ photoId }: { photoId: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="relative">
      {/* DEBUG OVERLAY */}
      <div className="absolute -top-8 left-0 px-2 py-1 bg-blue-900 text-white text-xs rounded z-50">
        SaveButton Rendered
      </div>
      
      <button
        onClick={() => setSaved(!saved)}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition border-4 border-blue-400 shadow-lg"
      >
        <span className="text-xl">{saved ? "📌" : "📄"}</span>
        <span className="font-bold text-lg">{saved ? "Saved" : "Save"}</span>
      </button>
    </div>
  );
}