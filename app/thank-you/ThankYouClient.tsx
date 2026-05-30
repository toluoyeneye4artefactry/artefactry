"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ThankYouClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center">
      <div className="max-w-md mx-auto px-4 py-10 space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Thank you for your purchase.
          </h1>
          <p className="text-sm text-slate-600">
            Your payment has been processed. You’ll receive an email with your
            download link shortly.
          </p>
        </div>

        {sessionId && (
          <p className="text-[11px] text-slate-500">
            Reference: <span className="font-mono">{sessionId}</span>
          </p>
        )}

        <div className="space-y-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
          >
            Go to your artefacts
          </Link>

          <div>
            <Link
              href="/templates"
              className="text-xs text-slate-700 hover:text-slate-900"
            >
              Browse more templates →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
