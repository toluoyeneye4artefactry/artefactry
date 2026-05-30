"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

type Activity = {
  id: string;
  user_id: string;
  action: string;
  created_at: string;
};

export default function AdminRecentActivity() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [events, setEvents] = useState<Activity[]>([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("activity_log")
        .select("id, user_id, action, created_at")
        .order("created_at", { ascending: false })
        .limit(10);

      setEvents((data as Activity[]) || []);
    }

    load();
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-800">
          Recent user activity
        </h2>
        <span className="text-xs text-gray-500">
          Last {events.length || 0} events
        </span>
      </div>

      {events.length === 0 ? (
        <p className="text-sm text-gray-500">
          No activity recorded yet. This will populate as users interact with
          the platform.
        </p>
      ) : (
        <ul className="space-y-2 text-sm">
          {events.map((e) => (
            <li key={e.id} className="flex justify-between">
              <span className="text-gray-800">{e.action}</span>
              <span className="text-gray-500 text-xs">
                {new Date(e.created_at).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
