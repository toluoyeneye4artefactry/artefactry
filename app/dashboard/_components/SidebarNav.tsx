"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarNav() {
  const pathname = usePathname();

  const links = [
    { href: "/dashboard", label: "Downloads" },
    { href: "/dashboard/history", label: "Purchase history" },
  ];

  return (
    <nav className="mt-6 space-y-1">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`block px-3 py-2 rounded-md text-sm font-medium ${
              active
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-700 hover:bg-white/70"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
