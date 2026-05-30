"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
import Button from "@/app/_components/ui/Button";
import Input from "@/app/_components/ui/Input";

export default function SignInPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignIn(e: any) {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setLoading(false);

    if (!error) setSent(true);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-10 rounded-xl shadow-md border border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
        <p className="text-gray-600 mb-6">
          Enter your email to receive a magic sign‑in link.
        </p>

        {sent ? (
          <div className="text-green-600 font-medium">
            Magic link sent! Check your inbox.
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="space-y-5">
            <Input
              type="email"
              label="Email address"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Button type="submit" loading={loading} className="w-full">
              Send magic link
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
