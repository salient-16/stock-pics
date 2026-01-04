import { NextResponse } from "next/server";
import Stripe from "stripe";

// Debug logging
console.log("🔧 Checkout API loaded");
console.log("Stripe key exists:", !!process.env.STRIPE_SECRET_KEY);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-12-15.clover",
});

export async function POST(request: Request) {
  console.log("📞 Checkout API called");
  
  try {
    const body = await request.json();
    console.log("Request body:", body);

    const { photoId, price = 199 } = body;

    if (!photoId) {
      return NextResponse.json(
        { error: "photoId is required" },
        { status: 400 }
      );
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Photo License - ${photoId}`,
              description: "High-resolution photo license",
            },
            unit_amount: Math.round(price * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      success_url: `${
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      }/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
      }/`,
      metadata: {
        photoId,
      },
    });

    console.log("Stripe session created:", session.id);

    if (!session.url) {
      throw new Error("Stripe did not return a checkout URL");
    }

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
    });
    
  } catch (error: any) {
    console.error("❌ Checkout error:", error);
    
    return NextResponse.json(
      {
        error: error.message || "Checkout failed",
        details: error.type || "unknown",
      },
      { status: 500 }
    );
  }
}