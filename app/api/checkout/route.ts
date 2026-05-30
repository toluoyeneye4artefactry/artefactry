import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const templateSlug = searchParams.get("template");

  if (!templateSlug) {
    return NextResponse.json({ error: "Missing template slug" }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: product, error } = await supabase
    .from("v_artefact_products")
    .select("*")
    .eq("slug", templateSlug)
    .single();

  if (error || !product) {
    return NextResponse.json({ error: "Template not found" }, { status: 404 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price: product.price_id, // uses templates.price_id via the view
        quantity: 1,
      },
    ],
    metadata: {
      template_slug: product.slug,
    },
    success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/templates/${product.slug}`,
  });

  return NextResponse.redirect(session.url!, 303);
}
