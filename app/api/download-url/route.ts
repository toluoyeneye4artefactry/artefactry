import { createClient } from "@supabase/supabase-js";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const templateId = searchParams.get("templateId");

  if (!templateId) {
    return new Response(
      JSON.stringify({ error: "Missing templateId parameter" }),
      { status: 400 }
    );
  }

  // Supabase client using SERVICE ROLE KEY
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );

  // ⭐ Correct path for your bucket structure (flat .docx files)
  const { data, error } = await supabase.storage
    .from("templates")
    .createSignedUrl(`${templateId}.docx`, 60 * 60 * 24); // 24 hours

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
    });
  }

  return new Response(JSON.stringify({ url: data.signedUrl }), {
    status: 200,
  });
}
