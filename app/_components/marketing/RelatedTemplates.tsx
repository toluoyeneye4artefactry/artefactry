import Link from "next/link";

interface RelatedTemplatesProps {
  templates: {
    slug: string;
    title: string;
    thumbnail?: string;
  }[];
}

export default function RelatedTemplates({ templates }: RelatedTemplatesProps) {
  if (!templates || templates.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold tracking-tight">Related templates</h3>

      <div className="grid sm:grid-cols-2 gap-4">
        {templates.map((t) => (
          <Link
            key={t.slug}
            href={`/templates/${t.slug}`}
            className="block border border-slate-200 rounded-xl p-4 hover:bg-slate-50 transition"
          >
            <p className="text-sm font-medium text-slate-900">{t.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
