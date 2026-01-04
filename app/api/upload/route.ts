// app/api/upload/route.ts - UPDATED WITH WATERMARK
import { NextRequest, NextResponse } from 'next/server';
import { uploadImageWithWatermark, getOriginalImageUrl } from '@/lib/cloudinary';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    console.log("📤 Upload API called");
    
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const title = formData.get('title') as string;
    const price = parseInt(formData.get('price') as string);
    const userId = formData.get('userId') as string;

    console.log("📝 Upload data:", { title, price, userId, fileSize: file?.size });

    // Validation
    if (!file) {
      console.error("❌ No file provided");
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      );
    }

    if (!title || !price || !userId) {
      console.error("❌ Missing required fields");
      return NextResponse.json(
        { error: 'Missing required fields: title, price, or userId' },
        { status: 400 }
      );
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      console.error("❌ Invalid file type:", file.type);
      return NextResponse.json(
        { error: 'Only image files are allowed' },
        { status: 400 }
      );
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      console.error("❌ File too large:", file.size);
      return NextResponse.json(
        { error: 'File size must be less than 10MB' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    console.log("🔄 Converting file to buffer...");
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique filename
    const timestamp = Date.now();
    const randomString = Math.random().toString(36).substring(2, 15);
    const originalName = file.name.replace(/\.[^/.]+$/, ""); // Remove extension
    const safeName = originalName.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
    const filename = `${safeName}_${timestamp}_${randomString}`;

    console.log("☁️ Uploading to Cloudinary with watermark...");
    
    // Upload with watermark to Cloudinary
    const { url: watermarkedUrl, public_id } = await uploadImageWithWatermark(buffer, {
      folder: 'stock-pics/uploads',
      public_id: filename,
      watermarkText: "STOCKPICS PREVIEW",
      userId: userId,
    });

    console.log("✅ Cloudinary upload successful:", { public_id });

    // Get original image URL (without watermark) for download after purchase
    const originalUrl = getOriginalImageUrl(public_id);

    // Save to database
    console.log("💾 Saving to database...");
    const photo = await prisma.photo.create({
      data: {
        title: title.trim(),
        price: price,
        imageUrl: watermarkedUrl, // Store watermarked version
        originalImageUrl: originalUrl, // Store original for download
        cloudinaryPublicId: public_id, // Store Cloudinary ID for future operations
        userId: userId,
        approved: false, // Default to false, needs admin approval
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    console.log("✅ Database save successful:", photo.id);

    return NextResponse.json({
      success: true,
      message: 'Photo uploaded successfully! Waiting for admin approval.',
      photo: {
        id: photo.id,
        title: photo.title,
        price: photo.price,
        imageUrl: photo.imageUrl, // Watermarked version
        createdAt: photo.createdAt,
        approved: photo.approved,
        user: photo.user,
      },
    });

  } catch (error: any) {
    console.error('❌ Upload error:', error);
    
    // Handle specific Cloudinary errors
    if (error.message?.includes('Cloudinary')) {
      return NextResponse.json(
        { 
          error: 'Image processing failed. Please try again with a different image.',
          details: error.message 
        },
        { status: 500 }
      );
    }

    // Handle database errors
    if (error.code === 'P2002') { // Prisma unique constraint error
      return NextResponse.json(
        { error: 'A photo with similar details already exists.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Upload failed. Please try again.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}

// OPTIONAL: Add GET method to check upload status or get upload guidelines
export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Photo Upload API',
    guidelines: {
      allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
      maxSize: '10MB',
      requiredFields: ['title', 'price', 'userId', 'file'],
      watermark: 'All uploaded images automatically receive a "STOCKPICS PREVIEW" watermark',
      approval: 'Photos require admin approval before appearing in the marketplace',
    },
  });
}