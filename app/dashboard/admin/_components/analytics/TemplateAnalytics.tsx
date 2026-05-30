"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import TemplateAnalyticsTable from "./TemplateAnalyticsTable";

export default function TemplateAnalytics() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      // 1. Load all templates
      const { data: templates } = await supabase
        .from("v_artefact_products")
        .select("slug, title");

      // 2. Load all activity logs for views
      const { data: views } = await supabase
        .from("activity_log")
        .select("metadata, action")
        .eq("action", "view_template");

      // 3. Load all purchases
      const { data: purchases } = await supabase
        .from("purchases")
        .select("template_slug");

      const viewCounts: Record<string, number> = {};
      const downloadCounts: Record<string, number> = {};

      views?.forEach((v) => {
        const slug = v.metadata?.slug;
        if (!slug) return;
        viewCounts[slug] = (viewCounts[slug] || 0) + 1;
      });

      purchases?.forEach((p) => {
        const slug = p.template_slug;
        if (!slug) return;
        downloadCounts[slug] = (downloadCounts[slug] || 0) + 1;
      });

      const rows = templates?.map((t) => {
        const views = viewCounts[t.slug] || 0;
        const downloads = downloadCounts[t.slug] || 0;
        const conversion =
          views === 0 ? 0 : Number(((downloads / views) * 100).toFixed(1));

        return {
          slug: t.slug,
          title: t.title,
          views,
          downloads,
          conversion,
        };
      });

      setRows(rows || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-4">
        Template analytics
      </h2>

      <TemplateAnalyticsTable rows={rows} loading={loading} />
    </div>
  );
}
