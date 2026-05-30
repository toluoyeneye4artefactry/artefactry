"use client";

import UserLookup from "./UserLookup";

export default function SupportToolsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-1">User support tools</h1>
        <p className="text-sm text-gray-600">
          Look up users, view activity, and resend download links.
        </p>
      </div>

      <UserLookup />
    </div>
  );
}
