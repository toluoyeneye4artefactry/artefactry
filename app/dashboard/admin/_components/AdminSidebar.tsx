"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const link = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={`block px-3 py-2 rounded-lg text-sm transition ${
        pathname === href
          ? "bg-black text-white shadow-sm"
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <aside className="w-60 border-r border-gray-200 bg-white/80 backdrop-blur p-4 space-y-3">
      <div className="text-xs font-semibold text-gray-500 mb-1">
        Admin navigation
      </div>
      {link("/dashboard/admin", "Overview")}
      {link("/dashboard/admin/sales", "Sales")}
      {link("/dashboard/admin/trends", "Trends")}
      {link("/dashboard/admin/support", "Support")}
      {link("/dashboard/admin/notifications", "Notifications")}
    </aside>
  );
}
