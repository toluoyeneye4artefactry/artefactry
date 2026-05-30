// app/auth/callback/route.ts
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");
  const next = url.searchParams.get("next") ?? "/";

  if (!token_hash || type !== "magiclink") {
    return NextResponse.redirect(new URL("/", url.origin));
  }

  // Use your fixed Next.js‑16‑compatible Supabase SSR client
  const supabase = createClient();

  const { data, error } = await supabase.auth.verifyOtp({
    type: "magiclink",
    token_hash,
  });

  if (error || !data.session) {
    return NextResponse.redirect(new URL("/", url.origin));
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
