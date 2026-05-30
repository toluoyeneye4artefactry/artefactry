"use client";

import NotificationsList from "./NotificationsList";

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Admin notifications</h1>
        <p className="text-sm text-gray-600">
          Important system events and issues that may need attention.
        </p>
      </div>

      <NotificationsList />
    </div>
  );
}
