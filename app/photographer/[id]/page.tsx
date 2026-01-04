import { prisma } from "@/lib/prisma";

export default async function PhotographerPage({ params }: any) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: { photos: true },
  });

  if (!user) return <div>User not found</div>;

  return (
    <div className="p-10">
      {/* <h1 className="text-3xl font-bold">{user.name}</h1> */}
      <p className="text-gray-500 mb-6">{user.email}</p>

      <div className="grid grid-cols-3 gap-6">
        {user.photos.map((photo) => (
          <img key={photo.id} src={photo.imageUrl} className="rounded" />
        ))}
      </div>
    </div>
  );
}
