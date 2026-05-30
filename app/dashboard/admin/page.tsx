"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

import AdminStatsGrid from "./_components/AdminStatsGrid";
import AdminRecentActivity from "./_components/AdminRecentActivity";
import TemplateAnalytics from "./_components/analytics/TemplateAnalytics";

export default function AdminPage() {
  const router = useRouter();

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [checking, setChecking] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    async function check() {
      const { data } = await supabase.auth.getUser();
      const role = data.user?.user_metadata?.role;

      if (role === "admin") {
        setAllowed(true);
      } else {
        router.replace("/dashboard");
      }

      setChecking(false);
    }

    check();
  }, []);

  if (checking) {
    return <div className="p-6 text-sm text-gray-600">Checking access…</div>;
  }

  if (!allowed) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Admin overview</h1>
        <p className="text-sm text-gray-600">
          High‑level view of sales, downloads, and user activity.
        </p>
      </div>

      <AdminStatsGrid />
      <AdminRecentActivity />

      {/* ⭐ Template Analytics Section */}
      <TemplateAnalytics />
    </div>
  );
}
