"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function EmailCapture({
  source,
  templateSlug,
}: {
  source: string;
  templateSlug?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");

    const { error } = await supabase.from("newsletter_signups").insert({
      email,
      source,
      template_slug: templateSlug ?? null,
    });

    if (error) {
      setStatus("error");
      return;
    }

    setStatus("done");
    setEmail("");
  }

  return (
    <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2">
      <h3 className="text-sm font-semibold">Stay in the loop</h3>
      <p className="text-xs text-slate-200">
        Get new artefacts and updates occasionally. No noise.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-3 py-2 rounded-full text-xs text-slate-900 border border-slate-300"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-medium hover:bg-slate-100 disabled:opacity-60"
        >
          {status === "loading"
            ? "Sending…"
            : status === "done"
            ? "Added"
            : "Notify me"}
        </button>
      </form>
      {status === "error" && (
        <p className="text-[11px] text-red-200">
          Something went wrong. Please try again.
        </p>
      )}
      {status === "done" && (
        <p className="text-[11px] text-emerald-200">
          You’re in. We’ll only email when it’s useful.
        </p>
      )}
    </div>
  );
}
