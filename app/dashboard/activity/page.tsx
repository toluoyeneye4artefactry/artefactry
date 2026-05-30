"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import DashboardShell from "@/app/_components/layout/DashboardShell";
import EmptyState from "@/app/_components/ui/EmptyState";

export default function ActivityPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { data } = await supabase
        .from("activity_log")
        .select("*")
        .eq("user_id", user?.id)
        .order("created_at", { ascending: false });

      setEvents(data || []);
    }

    load();
  }, []);

  if (events.length === 0) {
    return (
      <DashboardShell>
        <EmptyState
          title="No activity yet"
          description="Your recent actions will appear here."
        />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <h1 className="text-2xl font-semibold mb-6">Activity log</h1>

      <ul className="space-y-4">
        {events.map((e) => (
          <li key={e.id} className="border-b pb-3">
            <p className="font-medium">{e.action}</p>
            <p className="text-sm text-gray-600">
              {new Date(e.created_at).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </DashboardShell>
  );
}
