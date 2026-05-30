"use client";

import TemplatesTeaser from "../_components/marketing/TemplatesTeaser";
import EmailCapture from "../_components/marketing/EmailCapture";
import Link from "next/link";

const BRAND_BLUE = "#007BFF";

type CategoryKey =
  | "CX"
  | "Facilitation"
  | "Marketing"
  | "Product"
  | "Research"
  | "Strategy";

function CategoryIcon({ category }: { category: CategoryKey }) {
  const common = {
    stroke: BRAND_BLUE,
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  switch (category) {
    case "CX":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle {...common} cx={10} cy={12} r={4} />
          <circle {...common} cx={14} cy={12} r={4} />
        </svg>
      );
    case "Facilitation":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          {[6, 12, 18].map((x) =>
            [8, 12, 16].map((y) => (
              <circle
                key={`${x}-${y}`}
                {...common}
                cx={x}
                cy={y}
                r={0.8}
              />
            ))
          )}
          <circle {...common} cx={12} cy={12} r={1.4} />
        </svg>
      );
    case "Marketing":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <rect {...common} x={4} y={5} width={16} height={14} rx={3} />
          <path {...common} d="M8 15l4-5 4 3" />
          <path {...common} d="M12 10v2" />
        </svg>
      );
    case "Product":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <rect {...common} x={6} y={7} width={10} height={6} rx={1.5} />
          <rect {...common} x={8} y={11} width={10} height={6} rx={1.5} />
          <path {...common} d="M6 7l2-2h10" />
        </svg>
      );
    case "Research":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle {...common} cx={11} cy={11} r={4} />
          <path {...common} d="M14 14l4 4" />
        </svg>
      );
    case "Strategy":
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle {...common} cx={12} cy={12} r={6} />
          <path {...common} d="M12 6v3" />
          <path {...common} d="M12 12l3 3" />
          <path {...common} d="M9 15l3-3" />
        </svg>
      );
    default:
      return null;
  }
}

export default function HomePage() {
  return (
    <>
      
      <main className="flex-1 bg-white">
        {/* HERO */}
        <section className="border-b border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 py-16 space-y-6">
            <div className="space-y-3 max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Business templates that help you move faster — without starting from scratch.
              </h1>
              <div className="space-y-3 text-sm text-slate-600">
                <p>
                  Research, strategy, and operations templates — ready to use, easy to adapt.
                </p>
                <p>
                  Professionally designed, practical templates for small and medium-sized businesses.
                  Download once. Adapt to your needs. Get on with running your business.
                </p>
                <p className="text-xs text-slate-600">
                  Used by consultants, founders, and product teams. Templates tested in real client work.
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Link
                href="/templates"
                className="px-4 py-2.5 rounded-full bg-slate-900 text-white text-sm hover:bg-slate-800"
              >
                Browse templates
              </Link>
              <Link
                href="#how-it-works"
                className="px-4 py-2.5 rounded-full border border-slate-300 text-sm text-slate-700 hover:bg-slate-50"
              >
                See how it works
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 pt-6 text-[11px] font-medium text-slate-600">
              <span>NO SUBSCRIPTIONS</span>
              <span>DOWNLOAD INSTANTLY</span>
              <span>UK-FOCUSED, SME-FRIENDLY</span>
              <span>PRIVACY-FIRST CHECKOUT</span>
            </div>
          </div>
        </section>

        {/* THE PROBLEM + SOLUTION */}
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
            {/* Problem */}
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.12em]">
                The Problem
              </p>
              <p className="text-sm md:text-[15px] text-slate-800 leading-relaxed">
                Running a business means creating documents, processes, and systems — often from scratch.
              </p>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>
                  <span className="mr-2 text-[13px] font-semibold text-red-500">✕</span>
                  You lose time reinventing things that already exist
                </li>
                <li>
                  <span className="mr-2 text-[13px] font-semibold text-red-500">✕</span>
                  Online templates are either too generic or overly complex
                </li>
                <li>
                  <span className="mr-2 text-[13px] font-semibold text-red-500">✕</span>
                  Agencies and consultants are expensive
                </li>
              </ul>
            </div>

            {/* Solution */}
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.12em]">
                The Artefactry Solution
              </p>
              <p className="text-sm md:text-[15px] text-slate-800 leading-relaxed">
                Clear, adaptable templates you can use immediately — without subscriptions or bloated tools.
              </p>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>
                  <span className="mr-2 text-[13px] font-semibold" style={{ color: BRAND_BLUE }}>
                    ✓
                  </span>
                  Designed for real-world business use
                </li>
                <li>
                  <span className="mr-2 text-[13px] font-semibold" style={{ color: BRAND_BLUE }}>
                    ✓
                  </span>
                  Clear structure, not filler
                </li>
                <li>
                  <span className="mr-2 text-[13px] font-semibold" style={{ color: BRAND_BLUE }}>
                    ✓
                  </span>
                  Easy to edit and reuse
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="border-b border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 py-16 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.12em]">
                How it works
              </p>
              <h2 className="text-xl font-semibold tracking-tight">
                Three steps. No friction.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10 text-sm text-slate-700">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs"
                       style={{ backgroundColor: "rgba(0,123,255,0.08)" }}>
                    🔍
                  </div>
                  <div className="text-xs font-semibold text-slate-500">01</div>
                </div>
                <h3 className="font-semibold">Choose a template</h3>
                <p className="text-xs text-slate-600">
                  Browse templates by category, length, or use case.
                </p>
                <Link
                  href="/templates"
                  className="text-xs font-medium"
                  style={{ color: BRAND_BLUE }}
                >
                  Explore templates →
                </Link>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs"
                       style={{ backgroundColor: "rgba(0,123,255,0.08)" }}>
                    ⬇️
                  </div>
                  <div className="text-xs font-semibold text-slate-500">02</div>
                </div>
                <h3 className="font-semibold">Download instantly</h3>
                <p className="text-xs text-slate-600">
                  Pay once. Get immediate access. No waiting, no accounts required.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs"
                       style={{ backgroundColor: "rgba(0,123,255,0.08)" }}>
                    ✏️
                  </div>
                  <div className="text-xs font-semibold text-slate-500">03</div>
                </div>
                <h3 className="font-semibold">Adapt it to your business</h3>
                <p className="text-xs text-slate-600">
                  Edit in your preferred tool and tailor it to your needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU'LL FIND */}
        <section className="border-b border-slate-200 bg-slate-50">
          <div className="max-w-5xl mx-auto px-4 py-16 space-y-6">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.12em]">
              What you’ll find
            </p>
            <h2 className="text-xl font-semibold tracking-tight">
              Templates across every stage of work.
            </h2>

            <div className="grid md:grid-cols-3 gap-5 text-sm">
              {[
                {
                  key: "CX" as CategoryKey,
                  label: "CX",
                  meta: "3–5 templates · 3–4 pages",
                  desc: "Clear, practical tools for understanding and improving how customers experience your business.",
                },
                {
                  key: "Facilitation" as CategoryKey,
                  label: "Facilitation",
                  meta: "3–5 templates · 3–4 pages",
                  desc: "Structured, ready-to-run workshop templates that help teams align, ideate, and decide together.",
                },
                {
                  key: "Marketing" as CategoryKey,
                  label: "Marketing",
                  meta: "3–5 templates · 3–4 pages",
                  desc: "Templates that help you communicate clearly, position your offer, and plan campaigns without the fluff.",
                },
                {
                  key: "Product" as CategoryKey,
                  label: "Product",
                  meta: "3–5 templates · 3–4 pages",
                  desc: "Practical artefacts for defining problems, validating ideas, and shaping product direction.",
                },
                {
                  key: "Research" as CategoryKey,
                  label: "Research",
                  meta: "3–5 templates · 3–4 pages",
                  desc: "Lightweight, structured research tools for gathering insights and making evidence-based decisions.",
                },
                {
                  key: "Strategy" as CategoryKey,
                  label: "Strategy",
                  meta: "3–5 templates · 3–4 pages",
                  desc: "Clarity-driven templates for diagnosing challenges, framing opportunities, and making confident decisions.",
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={`/templates?category=${encodeURIComponent(item.label)}`}
                  className="group rounded-xl border border-slate-200 bg-white px-4 py-4 transition flex flex-col justify-between min-h-[170px] hover:shadow-sm"
                  style={{
                    transitionProperty: "background-color, border-color, box-shadow, transform",
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <CategoryIcon category={item.key} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-medium text-slate-500">
                      {item.meta}
                    </p>
                    <p className="text-sm font-semibold group-hover:text-slate-900">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-600 group-hover:text-slate-800">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-3 text-[11px] font-medium opacity-0 group-hover:opacity-100"
                       style={{ color: BRAND_BLUE }}>
                    View {item.label} templates →
                  </div>
                  <style jsx>{`
                    a.group:hover {
                      border-color: ${BRAND_BLUE};
                      background-color: rgba(0, 123, 255, 0.04);
                      transform: translateY(-1px);
                    }
                  `}</style>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WHY ARTEFACTRY */}
        <section className="border-b border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-4 py-16 space-y-4">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-[0.12em]">
              Why Artefactry
            </p>
            <h2 className="text-xl font-semibold tracking-tight">
              Built differently, on purpose.
            </h2>

            <ul className="text-sm text-slate-700 space-y-2">
              <li>
                <span className="mr-1" style={{ color: BRAND_BLUE }}>✓</span>
                No subscriptions — pay once, keep it
              </li>
              <li>
                <span className="mr-1" style={{ color: BRAND_BLUE }}>✓</span>
                Designed for SMEs, not enterprises
              </li>
              <li>
                <span className="mr-1" style={{ color: BRAND_BLUE }}>✓</span>
                Clear structure over generic filler
              </li>
              <li>
                <span className="mr-1" style={{ color: BRAND_BLUE }}>✓</span>
                Transparent pricing based on template size
              </li>
              <li>
                <span className="mr-1" style={{ color: BRAND_BLUE }}>✓</span>
                Privacy-friendly analytics and checkout
              </li>
            </ul>
          </div>
        </section>

        {/* TRUST & REASSURANCE */}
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
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
                     style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}>
                  💳
                </div>
                <div>Secure payments via Stripe</div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
                     style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}>
                  ⚖️
                </div>
                <div>UK-law-friendly policies</div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
                     style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}>
                  🕵️
                </div>
                <div>No tracking cookies</div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
                     style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}>
                  ✉️
                </div>
                <div>Support via email if you need help</div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-7 w-7 rounded-full flex items-center justify-center text-xs"
                     style={{ backgroundColor: "rgba(0,123,255,0.08)", color: BRAND_BLUE }}>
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

        {/* TEMPLATES TEASER */}
        <TemplatesTeaser />

        {/* EMAIL CAPTURE */}
        <section className="bg-slate-50 border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-4 py-16">
            <EmailCapture source="homepage" />
          </div>
        </section>
      </main>

    </>
  );
}
