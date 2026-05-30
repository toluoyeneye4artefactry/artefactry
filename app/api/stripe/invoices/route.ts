// app/api/stripe/invoices/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

// Stripe SDK auto‑uses its bundled API version
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET() {
  try {
    const customerId = process.env.STRIPE_CUSTOMER_ID!;

    if (!customerId) {
      return NextResponse.json(
        { error: "Missing STRIPE_CUSTOMER_ID" },
        { status: 400 }
      );
    }

    // Retrieve invoices for the customer
    const invoices = await stripe.invoices.list({
      customer: customerId,
      limit: 10,
    });

    return NextResponse.json({ invoices });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
