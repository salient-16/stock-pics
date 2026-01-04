// test-storage.ts
import { prisma } from '@/lib/prisma';

async function checkSetup() {
  try {
    console.log('🔍 Checking database setup...\n');
    
    const photos = await prisma.photo.findMany({
      take: 3,
      select: {
        id: true,
        title: true,
        imageUrl: true,
        originalImageUrl: true,
        cloudinaryPublicId: true,
      },
    });

    console.log('📊 Database photos found:', photos.length);
    
    photos.forEach((photo, index) => {
      console.log(`\n--- Photo ${index + 1} ---`);
      console.log(`Title: ${photo.title}`);
      console.log(`Display URL: ${photo.imageUrl}`);
      console.log(`Original URL: ${photo.originalImageUrl || 'N/A'}`);
      console.log(`Cloudinary ID: ${photo.cloudinaryPublicId || 'N/A'}`);
      
      // Check storage location
      if (photo.imageUrl?.includes('cloudinary.com')) {
        console.log('📍 Storage: Cloudinary');
      } else if (photo.imageUrl?.includes('localhost') || photo.imageUrl?.startsWith('/')) {
        console.log('📍 Storage: Local filesystem');
      } else if (photo.imageUrl?.includes('vercel.app') || photo.imageUrl?.includes('http')) {
        console.log('📍 Storage: External URL');
      } else {
        console.log('📍 Storage: Unknown');
      }
    });

    if (photos.length === 0) {
      console.log('\n⚠️ No photos found in database. Have you uploaded any?');
    }

  } catch (error: any) {
    console.error('❌ Error:', error.message);
    console.log('\nPossible issues:');
    console.log('1. Database not connected');
    console.log('2. Prisma not configured');
    console.log('3. Photo table empty');
  } finally {
    await prisma.$disconnect();
  }
}

checkSetup();