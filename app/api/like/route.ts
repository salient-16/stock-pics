import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getSessionUserId } from "@/lib/session";
import type { Session } from "next-auth";

export async function POST(req: Request) {
  const session: Session | null = await getServerSession(authOptions as any);
  const userId = getSessionUserId(session);

  if (!userId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { photoId } = await req.json();

  await prisma.like.create({
    data: {
      photoId,
      userId, // ✅ NO TypeScript error
    },
  });

  return Response.json({ success: true });
}
