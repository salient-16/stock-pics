"use client";

import { useState } from "react";

export default function AdminApproveButton({ photoId }: { photoId: string }) {
  const [loading, setLoading] = useState(false);

  async function approve() {
    setLoading(true);

    await fetch("/api/admin/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photoId }),
    });

    location.reload(); // simple & reliable
  }

  return (
    <button
      onClick={approve}
      disabled={loading}
      className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
    >
      {loading ? "Approving..." : "Approve"}
    </button>
  );
}
