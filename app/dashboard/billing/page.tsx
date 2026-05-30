"use client";

import { useEffect, useState } from "react";
import DashboardShell from "@/app/_components/layout/DashboardShell";
import SettingsCard from "@/app/_components/ui/SettingsCard";
import EmptyState from "@/app/_components/ui/EmptyState";
import Skeleton from "@/app/_components/ui/Skeleton";

export default function BillingPage() {
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/stripe/invoices");
      const data = await res.json();
      setInvoices(data || []);
      setLoading(false);
    }
    load();
  }, []);

  async function openStripePortal() {
    window.location.href = "/api/stripe/portal";
  }

  return (
    <DashboardShell>
      <h1 className="text-2xl font-semibold mb-6">Billing</h1>

      <SettingsCard title="Manage subscription">
        <p className="text-gray-700 mb-4">
          View invoices or update your payment details.
        </p>

        <button
          onClick={openStripePortal}
          className="bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-900"
        >
          Open billing portal
        </button>
      </SettingsCard>

      <SettingsCard title="Billing history">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        ) : invoices.length === 0 ? (
          <EmptyState
            title="No invoices yet"
            description="Your billing history will appear here once you have charges."
          />
        ) : (
          <ul className="space-y-3 text-sm text-gray-700">
            {invoices.map((inv) => (
              <li key={inv.id} className="flex justify-between">
                <span>{new Date(inv.created * 1000).toLocaleDateString()}</span>
                <span>£{(inv.amount_paid / 100).toFixed(2)}</span>
                <a
                  href={inv.invoice_pdf}
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  Download PDF
                </a>
              </li>
            ))}
          </ul>
        )}
      </SettingsCard>
    </DashboardShell>
  );
}
