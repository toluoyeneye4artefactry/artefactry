"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

type Stat = {
  label: string;
  value: string;
  hint?: string;
};

export default function AdminStatsGrid() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [stats, setStats] = useState<Stat[] | null>(null);

  useEffect(() => {
    async function load() {
      const [{ count: purchaseCount }, { count: templateCount }] =
        await Promise.all([
          supabase
            .from("purchases")
            .select("*", { count: "exact", head: true }),
          supabase
            .from("v_artefact_products")
            .select("*", { count: "exact", head: true }),
        ]);

      const s: Stat[] = [
        {
          label: "Total purchases",
          value: (purchaseCount ?? 0).toString(),
        },
        {
          label: "Total templates",
          value: (templateCount ?? 0).toString(),
        },
      ];

      setStats(s);
    }

    load();
  }, []);

  if (!stats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
        <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
        >
          <div className="text-xs uppercase tracking-wide text-gray-500 mb-1">
            {s.label}
          </div>
          <div className="text-2xl font-semibold">{s.value}</div>
          {s.hint && (
            <div className="text-xs text-gray-500 mt-1">{s.hint}</div>
          )}
        </div>
      ))}
    </div>
  );
}
