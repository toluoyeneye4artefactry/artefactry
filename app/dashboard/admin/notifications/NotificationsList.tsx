"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function NotificationsList() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("activity_log")
        .select("*")
        .in("action", ["payment_failed", "download_error", "webhook_error"])
        .order("created_at", { ascending: false })
        .limit(50);

      setItems(data || []);
    }

    load();
  }, []);

  if (items.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm text-sm text-gray-500">
        No notifications yet. System events will appear here.
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
      <ul className="space-y-2 text-sm">
        {items.map((n) => (
          <li
            key={n.id}
            className="flex justify-between items-start border-b last:border-none pb-2"
          >
            <div>
              <div className="font-medium text-gray-800">{n.action}</div>
              <div className="text-xs text-gray-500">
                {JSON.stringify(n.metadata)}
              </div>
            </div>
            <div className="text-xs text-gray-400">
              {new Date(n.created_at).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
