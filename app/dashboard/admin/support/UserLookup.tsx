"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
import UserActivity from "./UserActivity";
import ResendDownloadLink from "./ResendDownloadLink";

export default function UserLookup() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [email, setEmail] = useState("");
  const [user, setUser] = useState<any>(null);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function lookup() {
    setLoading(true);

    const { data: users } = await supabase
      .from("profiles")
      .select("*")
      .eq("email", email)
      .limit(1);

    const found = users?.[0];
    setUser(found);

    if (found) {
      const { data: purchases } = await supabase
        .from("purchases")
        .select("*")
        .eq("user_id", found.id);

      setPurchases(purchases || []);
    }

    setLoading(false);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm space-y-6">
      <div>
        <h2 className="text-sm font-semibold text-gray-800 mb-2">User lookup</h2>

        <div className="flex gap-2">
          <input
            type="email"
            placeholder="Enter user email…"
            className="border px-3 py-2 rounded-md w-64"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            onClick={lookup}
            className="bg-black text-white px-4 py-2 rounded-md text-sm"
          >
            Search
          </button>
        </div>
      </div>

      {loading && <p className="text-sm text-gray-500">Searching…</p>}

      {user && (
        <div className="space-y-6">
          <div>
            <h3 className="font-medium text-gray-800">User details</h3>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>

          <div>
            <h3 className="font-medium text-gray-800 mb-2">Purchases</h3>
            {purchases.length === 0 ? (
              <p className="text-sm text-gray-500">No purchases found.</p>
            ) : (
              <ul className="text-sm space-y-1">
                {purchases.map((p) => (
                  <li key={p.id}>
                    {p.template_slug} — {new Date(p.created_at).toLocaleString()}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <UserActivity userId={user.id} />
          <ResendDownloadLink userId={user.id} purchases={purchases} />
        </div>
      )}
    </div>
  );
}
