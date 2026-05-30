import { Suspense } from "react";
import { createClient } from "@supabase/supabase-js";
import TemplatesClient from "../../templates/TemplatesClient";
import { CATEGORY_CONFIG } from "@/app/_components/marketing/categoryConfig";

export default async function TemplatesPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: templates, error } = await supabase
    .from("v_artefact_products")
    .select("*")
    .order("title", { ascending: true });

  if (error) {
    console.error("Error loading templates:", error);
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-16">
      <Suspense fallback={<div>Loading…</div>}>
        <TemplatesClient
          templates={templates ?? []}
          categoryConfig={CATEGORY_CONFIG}
        />
      </Suspense>
    </main>
  );
}
