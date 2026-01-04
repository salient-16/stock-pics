import { prisma } from "@/lib/prisma";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const photos = await prisma.photo.findMany({
    where: { approved: false },
    orderBy: { createdAt: "desc" },
    include: { user: true },
  });

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">Pending Approvals</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {photos.map((photo) => (
          <div key={photo.id} className="border rounded-lg overflow-hidden">
            <Image
              src={photo.imageUrl}
              alt={photo.title}
              width={400}
              height={400}
              unoptimized
            />

            <div className="p-4">
              <p className="text-sm text-gray-600">
                By {photo.user.email}
              </p>

              <form action={`/api/admin/approve/${photo.id}`} method="post">
                <button className="mt-3 w-full bg-green-600 text-white py-2 rounded">
                  Approve
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
