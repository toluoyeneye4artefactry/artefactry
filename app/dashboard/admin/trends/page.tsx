"use client";

import TemplateTrendsChart from "./TemplateTrendsChart";

export default function TrendsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Template performance trends</h1>
        <p className="text-sm text-gray-600">
          Visualise views and downloads over time.
        </p>
      </div>

      <TemplateTrendsChart />
    </div>
  );
}
