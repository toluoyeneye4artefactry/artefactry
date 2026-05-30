"use client";

import Link from "next/link";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const BRAND_BLUE = "#007BFF";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      },
    });

    if (!error) {
      setStatus("sent");
    } else {
      setStatus("idle");
      alert("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-20 space-y-16">
      {/* BACK LINK */}
      <Link
        href="/templates"
        className="text-sm font-medium"
        style={{ color: BRAND_BLUE }}
      >
        ← Back to templates
      </Link>

      {/* INTRO SECTION */}
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight">
          Member portal
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
          Accounts are automatically created when you purchase a template.
          Sign in using the same email address you used at checkout.
        </p>

        <p className="text-xs text-slate-500 leading-relaxed max-w-xl">
          Browsing templates does not require an account. Purchasing a template
          will automatically create your member profile.
        </p>
      </div>

      {/* SIGN-IN BOX */}
      <section className="space-y-6 border border-slate-200 rounded-xl p-6 bg-white max-w-md mx-auto">
        <h2 className="text-lg font-semibold tracking-tight">
          Sign in to your account
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          Use the email address you used when purchasing a template.
        </p>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-600">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgba(0,123,255,0.25)]"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-1/2 px-4 py-2.5 rounded-md text-white text-sm transition disabled:opacity-50"
              style={{ backgroundColor: BRAND_BLUE }}
            >
              {status === "sending" ? "Sending..." : "Send magic link"}
            </button>
          </div>

          {status === "sent" && (
            <p className="text-xs text-green-600 text-center pt-2">
              Magic link sent! Check your inbox.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
