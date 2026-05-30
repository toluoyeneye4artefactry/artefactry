// app/api/stripe-webhook/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

// Stripe SDK auto‑uses its bundled API version
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const email = session.customer_details?.email;
    const templateSlug = session.metadata?.template_slug;

    if (!email || !templateSlug) {
      return NextResponse.json(
        { error: "Missing email or template slug" },
        { status: 400 }
      );
    }

    // IMPORTANT: Use service role Supabase client for webhooks
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // 1. Idempotency check
    const { data: existing } = await supabase
      .from("purchases")
      .select("id")
      .eq("stripe_session_id", session.id)
      .maybeSingle();

    if (!existing) {
      // 2. Create purchase record
      await supabase.from("purchases").insert({
        email,
        template_slug: templateSlug,
        stripe_session_id: session.id,
      });
    }

    // 3. Create 24‑hour download token
    await supabase.from("download_tokens").insert({
      email,
      template_slug: templateSlug,
      token: crypto.randomUUID(),
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    });
  }

  return NextResponse.json({ received: true });
}
