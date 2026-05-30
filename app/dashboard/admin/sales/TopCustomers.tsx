"use client";

import { useEffect, useState } from "react";

export default function TopCustomers() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/stripe/top-customers");
      const json = await res.json();
      setRows(json);
    }
    load();
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-3">
        Top customers
      </h2>

      {rows.length === 0 ? (
        <p className="text-sm text-gray-500">No customers yet.</p>
      ) : (
        <ul className="text-sm space-y-1">
          {rows.map((c) => (
            <li key={c.email} className="flex justify-between">
              <span>{c.email}</span>
              <span>£{(c.total / 100).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
