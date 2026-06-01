import { createClient } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

interface DownloadPageProps {
  searchParams: Promise<{ token?: string }>;
}

export default async function DownloadPage(props: DownloadPageProps) {
  const { token } = await props.searchParams;

  if (!token) {
    return <p>Missing download token.</p>;
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // 1️⃣ Look up token
  const { data: tokenRow, error: tokenError } = await supabase
    .from("download_tokens")
    .select("*")
    .eq("token", token)
    .single();

  if (tokenError || !tokenRow) {
    return <p>Invalid or expired download link.</p>;
  }

  // 2️⃣ Check expiry
  const expired = new Date(tokenRow.expires_at) < new Date();
  if (expired) {
    return <p>Your download link has expired. Please request a new one from your dashboard.</p>;
  }

  // 3️⃣ Fetch template info
  const { data: product, error: productError } = await supabase
    .from("v_artefact_products")
    .select("*")
    .eq("slug", tokenRow.template_slug)
    .single();

  if (productError || !product) {
    return <p>Template not found.</p>;
  }

  // 4️⃣ Generate signed URL for the DOCX file
  const { data: signedUrlData, error: signedUrlError } =
    await supabase.storage
      .from("templates")
      .createSignedUrl(product.file_path, 60); // 60 seconds

  if (signedUrlError || !signedUrlData?.signedUrl) {
    return <p>Unable to generate download link.</p>;
  }

  // 5️⃣ Redirect to the actual file
  redirect(signedUrlData.signedUrl);
}
