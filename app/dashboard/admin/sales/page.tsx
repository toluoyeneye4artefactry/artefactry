"use client";

import SalesSummary from "./SalesSummary";
import TopCustomers from "./TopCustomers";
import TemplateRevenueBreakdown from "./TemplateRevenueBreakdown";

export default function SalesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold mb-1">Sales metrics</h1>
        <p className="text-sm text-gray-600">
          Revenue, customers, and template performance.
        </p>
      </div>

      <SalesSummary />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TopCustomers />
        <TemplateRevenueBreakdown />
      </div>
    </div>
  );
}
