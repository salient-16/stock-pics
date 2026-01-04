"use client";

export default function ApproveButton({ photoId }: { photoId: string }) {
  const approve = async () => {
    await fetch("/api/admin/approve", {
      method: "POST",
      body: JSON.stringify({ photoId }),
    });

    window.location.reload();
  };

  return (
    <button
      onClick={approve}
      className="w-full bg-black text-white py-2 rounded hover:bg-zinc-800"
    >
      Approve
    </button>
  );
}
