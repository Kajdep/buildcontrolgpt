import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request: Request) {
  const { plan } = await request.json().catch(() => ({ plan: "free" }));
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (plan === "free") {
    return NextResponse.json({ message: "Free plan selected. No checkout required." });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({
      message: "Stripe is not configured. Add STRIPE_SECRET_KEY and price IDs to enable checkout.",
      demo: true,
    });
  }

  const price = plan === "plus" ? process.env.STRIPE_PRICE_PLUS_MONTHLY : process.env.STRIPE_PRICE_PROJECT_PACK;
  if (!price) return NextResponse.json({ message: "Missing Stripe price ID for selected plan." }, { status: 400 });

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await stripe.checkout.sessions.create({
    mode: plan === "plus" ? "subscription" : "payment",
    line_items: [{ price, quantity: 1 }],
    success_url: `${appUrl}?checkout=success`,
    cancel_url: `${appUrl}?checkout=cancelled`,
  });

  return NextResponse.json({ url: session.url });
}
