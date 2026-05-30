"use client";

import { useEffect, useState } from "react";

export default function SalesSummary() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/stripe/revenue");
      const json = await res.json();
      setData(json);
    }
    load();
  }, []);

  if (!data) {
    return <div className="h-28 bg-slate-50 rounded-xl animate-pulse" />;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-2">Total revenue</h2>
      <div className="text-3xl font-semibold mb-1">
        £{(data.total / 100).toFixed(2)}
      </div>
      <p className="text-xs text-gray-500">
        Based on Stripe invoice totals.
      </p>
    </div>
  );
}
