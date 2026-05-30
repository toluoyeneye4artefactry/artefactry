"use client";

export default function TemplateAnalyticsTable({
  rows,
  loading,
}: {
  rows: any[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="space-y-2">
        <div className="h-8 bg-gray-100 rounded animate-pulse" />
        <div className="h-8 bg-gray-100 rounded animate-pulse" />
        <div className="h-8 bg-gray-100 rounded animate-pulse" />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No analytics available yet. Views and downloads will appear here.
      </p>
    );
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-gray-500 border-b">
          <th className="py-2">Template</th>
          <th className="py-2">Views</th>
          <th className="py-2">Downloads</th>
          <th className="py-2">Conversion</th>
        </tr>
      </thead>

      <tbody>
        {rows.map((r) => (
          <tr key={r.slug} className="border-b last:border-none">
            <td className="py-2 font-medium">{r.title}</td>
            <td className="py-2">{r.views}</td>
            <td className="py-2">{r.downloads}</td>
            <td className="py-2">{r.conversion}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
