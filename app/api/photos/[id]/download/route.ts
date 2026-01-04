import { NextRequest, NextResponse } from 'next/server';
import { getOriginalImageUrl } from '@/lib/cloudinary';
import { prisma } from '@/lib/prisma';

// If you have auth configured for App Router
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // OPTION A: Get userId from query params (temporary solution)
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    // OPTION B: Get from headers/token (if you have auth)
    // const authHeader = request.headers.get('Authorization');
    // const token = authHeader?.replace('Bearer ', '');
    // const userId = await verifyToken(token); // Your token verification function
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Check if user has purchased this photo
    const order = await prisma.order.findFirst({
      where: {
        photoId: id,
        userId: userId,
        status: 'PAID',
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: 'You have not purchased this photo' },
        { status: 403 }
      );
    }

    // Get the photo
    const photo = await prisma.photo.findUnique({
      where: { id },
    });

    if (!photo?.originalImageUrl || !photo.cloudinaryPublicId) {
      return NextResponse.json(
        { error: 'Photo not available for download' },
        { status: 404 }
      );
    }

    // Get original image URL (without watermark)
    const downloadUrl = getOriginalImageUrl(photo.cloudinaryPublicId);

    return NextResponse.json({
      success: true,
      downloadUrl,
      filename: `${photo.title}.jpg`,
    });

  } catch (error: any) {
    console.error('Download error:', error);
    return NextResponse.json(
      { error: error.message || 'Download failed' },
      { status: 500 }
    );
  }
}