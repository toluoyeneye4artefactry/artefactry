"use client";

import { BRAND_BLUE } from "@/lib/constants";

export default function TrustReassurance() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-6">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.12em]">
          Trust & Reassurance
        </p>

        <h2 className="text-xl font-semibold tracking-tight">
          No dark patterns. No surprises.
        </h2>

        <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-700">
          <div className="flex items-start gap-3">
            <div
              className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}
            >
              💳
            </div>
            <div>Secure payments via Stripe</div>
          </div>

          <div className="flex items-start gap-3">
            <div
              className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}
            >
              ⚖️
            </div>
            <div>UK-law-friendly policies</div>
          </div>

          <div className="flex items-start gap-3">
            <div
              className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}
            >
              🕵️
            </div>
            <div>No tracking cookies</div>
          </div>

          <div className="flex items-start gap-3">
            <div
              className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}
            >
              ✉️
            </div>
            <div>Support via email if you need help</div>
          </div>

          <div className="flex items-start gap-3">
            <div
              className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}
            >
              📄
            </div>
            <div>Clear licence terms</div>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          We respect your time and your data.
        </p>
      </div>
    </section>
  );
}
