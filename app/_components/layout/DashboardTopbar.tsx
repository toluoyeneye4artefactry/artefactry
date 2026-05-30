"use client";

import ThemeToggle from "@/app/_components/ui/ThemeToggle";

export default function DashboardTopbar() {
  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6">
      <div className="text-sm text-gray-600">
        The Artefact Registry · Member Portal
      </div>
      <ThemeToggle />
    </header>
  );
}
