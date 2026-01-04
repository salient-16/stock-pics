import { NextRequest, NextResponse } from 'next/server';
import { prisma } from "@/lib/prisma";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    await prisma.photo.update({
      where: { id },
      data: {
        likesCount: { increment: 1 }
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error liking photo:", error);
    return NextResponse.json(
      { error: "Failed to like photo" },
      { status: 500 }
    );
  }
}