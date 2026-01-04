// lib/cloudinary.ts - UPDATED
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export async function uploadImageWithWatermark(
  imageBuffer: Buffer,
  options: {
    folder?: string;
    public_id?: string;
    watermarkText?: string;
    userId?: string;
  } = {}
): Promise<{ url: string; public_id: string }> {
  const {
    folder = 'stock-pics',
    public_id,
    watermarkText = "STOCKPICS PREVIEW",
    userId
  } = options;

  console.log("📤 Cloudinary upload started:", { folder, public_id });

  try {
    // Upload the original image first
    const uploadResult = await new Promise<any>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          public_id,
          overwrite: true,
          tags: userId ? [`user:${userId}`] : [],
          resource_type: 'auto',
        },
        (error, result) => {
          if (error) {
            console.error("❌ Cloudinary upload error:", error);
            reject(error);
          } else {
            console.log("✅ Cloudinary upload successful:", result.public_id);
            resolve(result);
          }
        }
      );
      
      uploadStream.end(imageBuffer);
    });

    // Create watermarked version URL
    const watermarkedUrl = cloudinary.url(uploadResult.public_id, {
      transformation: [
        { width: 1200, crop: "limit", quality: "auto:good" }, // Optimize for web
        {
          overlay: {
            font_family: "Arial",
            font_size: 60,
            font_weight: "bold",
            text: watermarkText,
          },
          color: "#FFFFFF",
          background: "#000000B3", // 70% opacity black
          opacity: 60, // 60% opacity for watermark
        },
        {
          gravity: "center", // Center watermark
          y: 0,
          x: 0,
        },
        { flags: "layer_apply" },
      ],
      secure: true,
    });

    console.log("🖼️ Watermarked URL generated:", watermarkedUrl);

    return {
      url: watermarkedUrl,
      public_id: uploadResult.public_id
    };
  } catch (error) {
    console.error('❌ Cloudinary upload error:', error);
    throw new Error(`Cloudinary upload failed: ${error.message}`);
  }
}

export function getOriginalImageUrl(publicId: string): string {
  return cloudinary.url(publicId, {
    transformation: [
      { quality: "auto:best" }, // Best quality for download
    ],
    secure: true,
  });
}

// Optional: Generate different watermark styles
export function getThumbnailUrl(publicId: string): string {
  return cloudinary.url(publicId, {
    transformation: [
      { width: 300, height: 200, crop: "fill", gravity: "auto" },
      {
        overlay: {
          font_family: "Arial",
          font_size: 20,
          text: "PREVIEW",
        },
        color: "#FFFFFF80", // 50% opacity
      },
      { gravity: "south_east", y: 5, x: 5 },
      { flags: "layer_apply" },
    ],
    secure: true,
  });
}

export default cloudinary;