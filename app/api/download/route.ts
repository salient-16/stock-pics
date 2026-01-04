import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getSessionUserId } from "@/lib/session";
import type { Session } from "next-auth";

export async function POST(req: Request) {
  const session: Session | null = await getServerSession(authOptions as any


  );

  const userId = getSessionUserId(session);

  if (!userId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { photoId } = await req.json();

  const order = await prisma.order.findFirst({
    where: {
      photoId,
      userId,
      status: "PAID",
    },
  });

  if (!order) {
    return new Response("Payment required", { status: 403 });
  }

  const photo = await prisma.photo.findUnique({
    where: { id: photoId },
  });

  return Response.json({ downloadUrl: photo?.imageUrl });
}
