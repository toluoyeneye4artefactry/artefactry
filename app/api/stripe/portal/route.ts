// app/api/stripe/portal/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

// Stripe SDK auto‑uses its bundled API version
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  try {
    // Later you will replace this with a lookup based on the logged‑in user
    const customerId = process.env.STRIPE_CUSTOMER_ID!;

    if (!customerId) {
      return NextResponse.json(
        { error: "Missing STRIPE_CUSTOMER_ID" },
        { status: 400 }
      );
    }

    // Create a billing portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: process.env.NEXT_PUBLIC_SITE_URL || "https://artefactry.com",
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
