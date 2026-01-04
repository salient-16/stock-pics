import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { Session } from "next-auth";

export async function GET() {
  const session = (await getServerSession(authOptions as any)) as Session & {
    user: {
      id: string;
      role: "ADMIN" | "BUYER" | "PHOTOGRAPHER";
    };
  };

  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const userId = session.user.id;

  const orders = await prisma.order.findMany({
    where: {
      status: "PAID",
      photo: {
        userId,
      },
    },
  });

  const total = orders.reduce((sum, order) => sum + order.amount, 0);

  return Response.json({ total, orders });
}
