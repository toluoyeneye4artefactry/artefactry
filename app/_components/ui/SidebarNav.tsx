"use client";

import { usePathname } from "next/navigation";
import NavItem from "./NavItem";

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-6 space-y-1">
      <NavItem href="/dashboard" label="Downloads" active={pathname === "/dashboard"} />
      <NavItem href="/dashboard/purchases" label="Purchase history" active={pathname === "/dashboard/purchases"} />
    </nav>
  );
}
