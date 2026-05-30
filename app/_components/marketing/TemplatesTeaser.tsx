"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import PerfectForBadge from "./PerfectForBadge";

type Template = {
  slug: string;
  title: string;
  description_short?: string;
  thumbnail_path?: string;
  perfect_for?: string;
};

export default function TemplatesTeaser() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("v_artefact_products")
        .select("slug, title, description_short, thumbnail_path, perfect_for")
        .limit(6);

      setTemplates((data as Template[]) || []);
      setLoading(false);
    }

    load();
  }, []);

  return (
    <section id="templates" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">
              A registry of working artefacts.
            </h2>
            <p className="text-sm text-slate-600">
              Curated templates used in real teams, ready to drop into your workflow.
            </p>
          </div>
          <Link
            href="/templates"
            className="text-xs text-slate-700 hover:text-slate-900"
          >
            View all templates →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="h-28 rounded-lg bg-slate-100 mb-3" />
                  <div className="h-3 w-3/4 bg-slate-200 rounded-full mb-2" />
                  <div className="h-3 w-1/2 bg-slate-200 rounded-full mb-1" />
                </div>
              ))
            : templates.map((t) => (
                <Link
                  key={t.slug}
                  href={`/templates/${t.slug}`}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-slate-300 hover:shadow-md transition"
                >
                  <div className="mb-3">
                    {t.thumbnail_path ? (
                      <img
                        src={t.thumbnail_path}
                        alt={t.title}
                        className="w-full h-28 object-cover rounded-lg border border-slate-200 bg-slate-100"
                      />
                    ) : (
                      <div className="w-full h-28 rounded-lg border border-slate-200 bg-slate-100" />
                    )}
                  </div>

                  <h3 className="text-sm font-semibold mb-1">{t.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3">
                    {t.description_short}
                  </p>

                  <PerfectForBadge text={t.perfect_for} />
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
