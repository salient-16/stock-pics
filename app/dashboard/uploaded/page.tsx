import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function UploadedPhotosPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/auth/login");
  }

  const photos = await prisma.photo.findMany({
    where: {
      user: {
        email: session.user.email,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold mb-6">My Uploaded Photos</h1>

      {photos.length === 0 ? (
        <p className="text-gray-500">No uploads yet.</p>
      ) : (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="break-inside-avoid rounded-lg overflow-hidden border"
            >
              <Image
                src={photo.imageUrl}
                alt={photo.title}
                width={400}
                height={400}
                className="w-full h-auto"
              />

              <div className="p-3 text-sm">
                <p className="font-medium">{photo.title}</p>

                <p className="text-gray-600">
                  ₹{photo.price} ·{" "}
                  {photo.approved ? (
                    <span className="text-green-600">Approved</span>
                  ) : (
                    <span className="text-orange-600">Pending</span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
