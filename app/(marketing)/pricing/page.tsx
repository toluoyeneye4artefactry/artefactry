import Link from "next/link";
import TrustReassurance from "@/app/_components/marketing/TrustReassurance";

const BRAND_BLUE = "#007BFF";

export default function PricingPage() {
  return (
    <>
      <main className="px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-20">
          {/* PAGE INTRO */}
          <div className="space-y-3">
            <h1 className="text-2xl font-semibold tracking-tight">
              Simple, transparent pricing.
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pay once. Download instantly. No subscriptions, no accounts, no surprises.
            </p>
          </div>

          {/* SINGLE TEMPLATE SECTION */}
          <section className="space-y-6 border-b border-slate-200 pb-12">
            <h2 className="text-xl font-semibold tracking-tight">
              Single template
            </h2>

            <p className="text-3xl font-semibold text-slate-900">£24.99</p>

            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              Professionally designed business templates you can use immediately.
            </p>

            <ul className="text-sm text-slate-700 space-y-2 pt-2">
              <li>
                <span style={{ color: BRAND_BLUE }}>✓</span> Pay once, keep it forever
              </li>
              <li>
                <span style={{ color: BRAND_BLUE }}>✓</span> Clear structure, no filler
              </li>
              <li>
                <span style={{ color: BRAND_BLUE }}>✓</span> Commercial use included
              </li>
              <li>
                <span style={{ color: BRAND_BLUE }}>✓</span> Instant download
              </li>
              <li>
                <span style={{ color: BRAND_BLUE }}>✓</span> No subscriptions
              </li>
            </ul>

            <Link
              href="/templates"
              className="inline-block mt-4 px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm hover:bg-slate-800 transition"
            >
              Browse templates
            </Link>
          </section>

          {/* TRUST & REASSURANCE — SHARED COMPONENT */}
          <TrustReassurance />
        </div>
      </main>
    </>
  );
}
