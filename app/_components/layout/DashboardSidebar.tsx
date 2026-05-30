"use client";

import { usePathname } from "next/navigation";
import SidebarNav from "@/app/_components/ui/SidebarNav";

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[300px] border-r border-gray-200 bg-[#F7F7F7] flex flex-col">
      <div className="px-6 pt-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
            <img
              src="/artefactry-logo.png"
              alt="The Artefact Registry"
              className="h-7 w-7 object-contain"
            />
          </div>

          <div>
            <div className="text-sm font-semibold tracking-wide">
              The Artefact Registry
            </div>
            <div className="text-xs text-gray-500">
              Member Portal
            </div>
          </div>
        </div>

        <SidebarNav />
      </div>

      <div className="mt-auto px-6 py-4 border-t border-gray-200 text-xs text-gray-500">
        Signed in workspace
      </div>
    </aside>
  );
}
