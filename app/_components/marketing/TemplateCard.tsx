"use client";

import Link from "next/link";
import { CATEGORY_CONFIG } from "@/app/_components/marketing/categoryConfig";

interface TemplateCardProps {
  template: {
    id: string;
    slug: string;
    title: string;
    category: string;
  };
}

export default function TemplateCard({ template }: TemplateCardProps) {
  // Narrow the category type safely
  const category =
    CATEGORY_CONFIG[template.category as keyof typeof CATEGORY_CONFIG];

  return (
    <Link
      href={`/templates/${template.slug}`}
      className="block border border-slate-200 rounded-lg p-4 hover:shadow-sm transition cursor-pointer"
    >
      {/* CATEGORY BADGE WITH ICON */}
      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
        <span>{category.icon}</span>
        <span>{category.label}</span>
      </div>

      {/* TITLE */}
      <h3 className="text-sm font-medium text-slate-900 leading-snug">
        {template.title}
      </h3>
    </Link>
  );
}
