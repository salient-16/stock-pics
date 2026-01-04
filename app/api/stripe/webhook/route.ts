import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const event = await req.json();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    await prisma.order.updateMany({
      where: {
        photoId: session.metadata.photoId,
        userId: session.metadata.userId,
      },
      data: { status: "PAID" },
    });
  }

  return new Response("OK");
}
