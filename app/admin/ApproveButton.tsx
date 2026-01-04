"use client";

import { useState } from "react";

export default function ApproveButton({ photoId }: { photoId: string }) {
  const [loading, setLoading] = useState(false);

  async function approve() {
    setLoading(true);

    const res = await fetch("/api/admin/approve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photoId }),
    });

    if (res.ok) {
      location.reload(); // simple + effective
    } else {
      alert("Approval failed");
    }

    setLoading(false);
  }

  return (
    <button
      onClick={approve}
      disabled={loading}
      className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
    >
      {loading ? "Approving..." : "Approve"}
    </button>
  );
}
