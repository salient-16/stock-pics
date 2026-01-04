"use client";

export default function DownloadButton({ photoId }: { photoId: string }) {
  const download = async () => {
    const res = await fetch("/api/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ photoId }),
    });

    if (!res.ok) {
      alert("Purchase required");
      return;
    }

    const data = await res.json();
    window.open(data.downloadUrl, "_blank");
  };

  return (
    <button
      onClick={download}
      className="mt-2 border px-4 py-2 rounded"
    >
      Download
    </button>
  );
}
