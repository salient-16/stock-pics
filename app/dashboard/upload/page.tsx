"use client";

import { useState } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function handleUpload() {
    if (!file) return alert("Select an image");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) alert("Upload successful");
    else alert("Upload failed");
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="relative w-full max-w-xl rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-8">

        <h1 className="text-3xl font-semibold mb-6">
          Upload your photo
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="mb-4 block w-full text-sm"
        />

        <input
          type="text"
          placeholder="Photo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-4 rounded-lg bg-black/40 border border-white/20 px-4 py-3 outline-none"
        />

        <textarea
          placeholder="Description (mood, story, location, usage)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full mb-6 rounded-lg bg-black/40 border border-white/20 px-4 py-3 outline-none"
        />

        <button
          onClick={handleUpload}
          className="w-full rounded-xl bg-white text-black py-3 font-semibold hover:bg-white/90 transition"
        >
          Upload & Publish
        </button>
      </div>
    </main>
  );
}
