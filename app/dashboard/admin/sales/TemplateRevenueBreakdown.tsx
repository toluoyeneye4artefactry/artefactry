"use client";

import { useEffect, useState } from "react";

export default function TemplateRevenueBreakdown() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/stripe/template-revenue");
      const json = await res.json();
      setRows(json);
    }
    load();
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-3">
        Template revenue breakdown
      </h2>

      {rows.length === 0 ? (
        <p className="text-sm text-gray-500">No template revenue yet.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-2">Template</th>
              <th className="py-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r: any) => (
              <tr key={r.slug} className="border-b last:border-none">
                <td className="py-2">{r.title}</td>
                <td className="py-2">£{(r.total / 100).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
