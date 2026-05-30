import Link from "next/link";

export default function PricingPreviewSection() {
  return (
    <section id="pricing" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">Simple, transparent pricing.</h2>
            <p className="text-sm text-slate-600">
              Start with a single artefact or unlock the full registry.
            </p>
          </div>
          <Link
            href="/pricing"
            className="text-xs text-slate-700 hover:text-slate-900"
          >
            View full pricing →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-500 mb-1">
              Single template
            </div>
            <div className="text-2xl font-semibold mb-1">£X</div>
            <p className="text-xs text-slate-600 mb-3">
              Ideal when you just need one specific artefact for a project or workshop.
            </p>
            <ul className="text-xs text-slate-600 space-y-1 mb-4">
              <li>• One premium artefact</li>
              <li>• Commercial use</li>
              <li>• Updates included</li>
            </ul>
            <Link
              href="/templates"
              className="inline-flex text-xs px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800"
            >
              Browse templates
            </Link>
          </div>

          <div className="rounded-xl border border-slate-900 bg-slate-900 text-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-200 mb-1">
              Registry access
            </div>
            <div className="text-2xl font-semibold mb-1">£Y / year</div>
            <p className="text-xs text-slate-200 mb-3">
              For teams and practitioners who want a growing library of working artefacts.
            </p>
            <ul className="text-xs text-slate-200 space-y-1 mb-4">
              <li>• All current templates</li>
              <li>• New artefacts as they’re added</li>
              <li>• Priority support</li>
            </ul>
            <Link
              href="/pricing"
              className="inline-flex text-xs px-3 py-1.5 rounded-full bg-white text-slate-900 hover:bg-slate-100"
            >
              View pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
