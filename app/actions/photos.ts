"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function likePhoto(photoId: string) {
  try {
    await prisma.photo.update({
      where: { id: photoId },
      data: {
        likesCount: { increment: 1 }
      }
    });
    revalidatePath("/explore");
    return { success: true };
  } catch (error) {
    console.error("Error liking photo:", error);
    return { success: false, error: "Failed to like photo" };
  }
}

export async function savePhoto(photoId: string) {
  try {
    await prisma.photo.update({
      where: { id: photoId },
      data: {
        saves: { increment: 1 }
      }
    });
    revalidatePath("/explore");
    return { success: true };
  } catch (error) {
    console.error("Error saving photo:", error);
    return { success: false, error: "Failed to save photo" };
  }
}