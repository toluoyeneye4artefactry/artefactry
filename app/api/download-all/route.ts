// app/api/download-all/route.ts
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  // Next.js 16: cookies() must be awaited
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!, // service role required for storage + table access
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  const { data: purchases, error } = await supabase
    .from("purchases")
    .select("template_slug")
    .eq("email", user.email);

  if (error || !purchases || purchases.length === 0) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  const templateIds = Array.from(
    new Set(purchases.map((p) => p.template_slug))
  );

  const urls: string[] = [];

  for (const templateId of templateIds) {
    const { data, error: urlError } = await supabase.storage
      .from("templates")
      .createSignedUrl(`${templateId}.docx`, 60 * 60 * 24);

    if (!urlError && data?.signedUrl) {
      urls.push(data.signedUrl);
    }
  }

  // For now, redirect to the first file; ZIP bundling can be added later.
  if (urls.length > 0) {
    return NextResponse.redirect(urls[0]);
  }

  return NextResponse.redirect(new URL("/dashboard", req.url));
}
