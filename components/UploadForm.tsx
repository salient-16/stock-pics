// components/UploadForm.tsx
"use client";

import { useState } from 'react';
import { Upload } from 'lucide-react';

export function UploadForm() {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string>('');

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUploading(true);

    const formData = new FormData(e.currentTarget);
    const fileInput = e.currentTarget.image as HTMLInputElement;
    const file = fileInput.files?.[0];

    if (!file) {
      alert('Please select an image');
      setUploading(false);
      return;
    }

    try {
      const response = await fetch('/api/photos/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        alert('Photo uploaded successfully! Waiting for admin approval.');
        // Reset form
        e.currentTarget.reset();
        setPreview('');
      } else {
        alert(data.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <form onSubmit={handleUpload} className="space-y-6 p-6 bg-gray-900/50 rounded-2xl">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Photo
        </label>
        <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center hover:border-gray-600 transition-colors">
          {preview ? (
            <div className="space-y-4">
              <img 
                src={preview} 
                alt="Preview" 
                className="mx-auto h-48 object-cover rounded-lg"
              />
              <p className="text-sm text-gray-400">Preview will have watermark after upload</p>
            </div>
          ) : (
            <div className="space-y-3">
              <Upload className="w-12 h-12 mx-auto text-gray-500" />
              <p className="text-gray-400">Drag & drop or click to upload</p>
              <p className="text-sm text-gray-500">Watermark will be added automatically</p>
            </div>
          )}
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            className="mt-4 block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Title
        </label>
        <input
          type="text"
          name="title"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter photo title"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Price (USD)
        </label>
        <input
          type="number"
          name="price"
          min="1"
          max="999"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter price"
          required
        />
      </div>

      <button
        type="submit"
        disabled={uploading}
        className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {uploading ? 'Uploading...' : 'Upload Photo'}
      </button>

      <p className="text-sm text-gray-500 text-center">
        A "STOCKPICS PREVIEW" watermark will be automatically added. Original file will be available after purchase.
      </p>
    </form>
  );
}