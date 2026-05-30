"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function UserActivity({ userId }: { userId: string }) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("activity_log")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(20);

      setEvents(data || []);
    }

    load();
  }, [userId]);

  return (
    <div>
      <h3 className="font-medium text-gray-800 mb-2">Recent activity</h3>

      {events.length === 0 ? (
        <p className="text-sm text-gray-500">No activity found.</p>
      ) : (
        <ul className="text-sm space-y-1">
          {events.map((e) => (
            <li key={e.id}>
              {e.action} — {new Date(e.created_at).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
