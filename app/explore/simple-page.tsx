"use client";

export default function SimpleExplorePage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Simple Explore Page</h1>
      <p>If this loads, your routing works.</p>
      <a href="/explore/1" className="mt-4 inline-block px-4 py-2 bg-blue-500 text-white rounded">
        Go to /explore/1
      </a>
    </div>
  );
}