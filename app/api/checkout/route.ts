import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(req: Request) {
  console.log("🔥 HIT CHECKOUT ROUTE", req.url);

  const { searchParams } = new URL(req.url);
  const templateSlug = searchParams.get("template");

  if (!templateSlug) {
    return NextResponse.json(
      { error: "Missing template slug" },
      { status: 400 }
    );
  }

  // Public, read-only lookup of the product by slug
  const { data: product, error } = await supabase
    .from("v_artefact_products")
    .select("*")
    .eq("slug", templateSlug)
    .single();

  if (error || !product) {
    console.error("Template lookup failed", { error, templateSlug });
    return NextResponse.json(
      { error: "Template not found" },
      { status: 404 }
    );
  }

  // No Supabase auth dependency here; Stripe will collect email
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price: product.price_id,
        quantity: 1,
      },
    ],
    // Email will come from Stripe Checkout UI; webhook uses customer_details.email
    metadata: {
      template_slug: product.slug,
    },
    success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/templates/${product.slug}`,
  });

  // For <a href="/api/checkout?..."> we must redirect
  return NextResponse.redirect(session.url!, 303);
}
