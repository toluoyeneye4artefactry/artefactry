import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY!);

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
    console.error("❌ Signature verification failed:", err.message);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  console.log("🔔 Received event:", event.type);

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const email = session.customer_details?.email;
    const templateSlug = session.metadata?.template_slug;

    if (!email || !templateSlug) {
      console.error("❌ Missing email or templateSlug", { email, templateSlug });
      return NextResponse.json(
        { error: "Missing email or template slug" },
        { status: 400 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // 1️⃣ Idempotency check
    const { data: existing } = await supabase
      .from("purchases")
      .select("id")
      .eq("stripe_session_id", session.id)
      .maybeSingle();

    // 2️⃣ Insert purchase record
    if (!existing) {
      console.log("📝 Inserting purchase record");
      await supabase.from("purchases").insert({
        email,
        template_slug: templateSlug,
        stripe_session_id: session.id,
      });
    }

    // 3️⃣ Create download token
    const token = crypto.randomUUID();
    console.log("🔑 Creating download token");

    await supabase.from("download_tokens").insert({
      email,
      template_slug: templateSlug,
      token,
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    });

    // 4️⃣ Send Artefactry-branded email
    console.log("📧 Sending Artefactry email to:", email);

    await resend.emails.send({
      from: "no-reply@artefactry.com",
      to: email,
      subject: "Your Artefactry Order is Ready",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 24px; max-width: 600px; margin: auto; color: #1a1a1a;">
          <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 16px;">
            Your Artefactry Order is Ready
          </h1>

          <p style="font-size: 16px; margin-bottom: 24px;">
            Your purchase is confirmed — thank you for choosing Artefactry.
          </p>

          <div style="background: #f8f9fc; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 14px;">
              <strong>Order ID:</strong> ${session.id}
            </p>
            <p style="margin: 4px 0 0; font-size: 14px;">
              <strong>Template:</strong> ${templateSlug.replace(/-/g, " ")}
            </p>
          </div>

          <p style="font-size: 16px; margin-bottom: 12px;">
            Your template is ready to download:
          </p>

          <a
            href="${process.env.NEXT_PUBLIC_SITE_URL}/download?token=${token}"
            style="
              display: inline-block;
              background: #007BFF;
              color: white;
              padding: 12px 20px;
              border-radius: 6px;
              text-decoration: none;
              font-size: 16px;
              font-weight: 600;
              margin-bottom: 24px;
            "
          >
            Download Template
          </a>

          <p style="font-size: 14px; color: #555; margin-bottom: 24px;">
            This link will expire in 24 hours.
          </p>

          <p style="font-size: 14px; margin-bottom: 8px;">
            You can generate a fresh link anytime from your dashboard:
          </p>

          <p style="margin-bottom: 24px;">
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard" style="color: #007BFF;">
              ${process.env.NEXT_PUBLIC_SITE_URL}/dashboard
            </a>
          </p>

          <p style="font-size: 14px; margin-bottom: 8px;">
            If you need help with your order, please submit a message through our Contact page:
          </p>

          <p>
            <a href="${process.env.NEXT_PUBLIC_SITE_URL}/contact" style="color: #007BFF;">
              ${process.env.NEXT_PUBLIC_SITE_URL}/contact
            </a>
          </p>

          <p style="margin-top: 32px; font-size: 14px; color: #555;">
            Thanks again for being part of Artefactry.<br />
            — The Artefactry Team
          </p>
        </div>
      `,
    });
  }

  return NextResponse.json({ received: true });
}
