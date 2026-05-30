import SiteHeader from "../../_components/marketing/SiteHeader";
import SiteFooter from "../../_components/marketing/SiteFooter";
import TemplateDetailClient from "./TemplateDetailClient";
import { createClient } from "@supabase/supabase-js";

interface TemplateDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function TemplateDetailPage({ params }: TemplateDetailPageProps) {
  const { slug } = await params; // ✅ FIX: unwrap params

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Fetch main template
  const { data: template, error: templateError } = await supabase
    .from("v_artefact_products")
    .select("*")
    .eq("slug", slug)
    .single();

  // If template not found → show fallback page
  if (!template || templateError) {
    return (
      <>
        <SiteHeader />
        <main className="max-w-3xl mx-auto px-4 py-20">
          <h1 className="text-2xl font-semibold">Template not found</h1>
          <p className="text-slate-600 mt-2">
            The template you’re looking for doesn’t exist or is no longer available.
          </p>
        </main>
        <SiteFooter />
      </>
    );
  }

  // Fetch related templates
  const { data: related } = await supabase
    .from("v_artefact_products")
    .select("*")
    .eq("category", template.category)
    .neq("slug", slug)
    .limit(3);

  return (
    <>
      <SiteHeader />

      <main className="px-4 py-20">
        <div className="max-w-3xl mx-auto space-y-20">
          <TemplateDetailClient template={template} related={related ?? []} />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
