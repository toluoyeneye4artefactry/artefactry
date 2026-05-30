"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import TemplateCard from "../_components/marketing/TemplateCard";

const BRAND_BLUE = "#007BFF";

const categories = [
  "All",
  "CX",
  "Facilitation",
  "Marketing",
  "Product",
  "Research",
  "Strategy",
];

interface TemplatesClientProps {
  templates: any[];
  categoryConfig: Record<
    string,
    {
      label: string;
      icon: string;
      description: string;
    }
  >;
}

export default function TemplatesClient({
  templates,
  categoryConfig,
}: TemplatesClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeCategory = searchParams.get("category") || "All";
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = templates;

    if (activeCategory !== "All") {
      result = result.filter((t) => t.category === activeCategory);
    }

    if (search.trim()) {
      result = result.filter((t) =>
        t.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;
  }, [templates, activeCategory, search]);

  return (
    <div className="space-y-10">
      {/* TITLE */}
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight">
          Explore the registry.
        </h1>
        <p className="text-sm text-slate-600 max-w-lg">
          Browse all available artefacts and find the right template for your next project.
        </p>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search templates…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm"
      />

      {/* FILTER BAR */}
      <div className="flex flex-wrap gap-3 pt-2">
        {categories.map((cat) => {
          const active = cat === activeCategory;
          const config =
            cat !== "All"
              ? categoryConfig[cat]
              : null;

          return (
            <button
              key={cat}
              onClick={() =>
                router.push(
                  cat === "All"
                    ? "/templates"
                    : `/templates?category=${encodeURIComponent(cat)}`
                )
              }
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition cursor-pointer ${
                active ? "bg-blue-50" : "bg-white hover:bg-slate-50"
              }`}
              style={{
                borderColor: active ? BRAND_BLUE : "#CBD5E1",
                color: active ? BRAND_BLUE : "#475569",
              }}
            >
              {cat !== "All" && config && <span>{config.icon}</span>}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* CATEGORY DESCRIPTION */}
      {activeCategory !== "All" && (
        <p className="text-sm text-slate-600 max-w-xl pt-1">
          {categoryConfig[activeCategory].description}
        </p>
      )}

      {/* TEMPLATE GRID */}
      <div className="grid md:grid-cols-3 gap-6 pt-4">
        {filtered.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}
