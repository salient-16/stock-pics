import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    // 1. Check session
    const session = await getServerSession();
    console.log("SESSION:", session);

    if (!session || !session.user?.email) {
      return NextResponse.json(
        { error: "Not authenticated" },
        { status: 401 }
      );
    }

    // 2. Read file
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file received" },
        { status: 400 }
      );
    }

    console.log("FILE:", file.name, file.type, file.size);

    // 3. Upload to Cloudinary
    const buffer = Buffer.from(await file.arrayBuffer());

    const uploadResult: any = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "stock-pics" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    console.log("CLOUDINARY RESULT:", uploadResult.secure_url);

    // 4. Save to DB
    const photo = await prisma.photo.create({
      data: {
        title: file.name,
        imageUrl: uploadResult.secure_url,
        price: 199,
        approved: false,
        user: {
          connect: { email: session.user.email },
        },
      },
    });

    return NextResponse.json(photo);
  } catch (err: any) {
    console.error("UPLOAD ERROR:", err);
    return NextResponse.json(
      { error: err.message || "Upload failed" },
      { status: 500 }
    );
  }
}
