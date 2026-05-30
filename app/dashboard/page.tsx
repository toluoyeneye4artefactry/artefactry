"use client";

import { useState } from "react";
import DashboardShell from "@/app/_components/layout/DashboardShell";
import { Tabs } from "@/app/_components/ui/Tabs";
import DownloadsView from "./views/DownloadsView";
import PurchaseHistoryView from "./views/PurchaseHistoryView";

export default function DashboardPage() {
  const [active, setActive] = useState("downloads");

  return (
    <DashboardShell>
      <Tabs
        tabs={[
          { id: "downloads", label: "Downloads" },
          { id: "history", label: "Purchase history" },
        ]}
        activeId={active}
        onChange={setActive}
      />

      {active === "downloads" && <DownloadsView />}
      {active === "history" && <PurchaseHistoryView />}
    </DashboardShell>
  );
}
