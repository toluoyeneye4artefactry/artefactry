export default function TrustStrip() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold tracking-tight">Trust & reassurance</h2>

      <p className="text-sm text-slate-700 leading-relaxed max-w-xl">
        No dark patterns. No surprises.
      </p>

      <div className="grid sm:grid-cols-2 gap-y-6 gap-x-10 pt-2">

        {/* Secure payments */}
        <div className="flex items-start gap-3">
          <span className="text-lg">💳</span>
          <span className="text-sm text-slate-700">Secure payments via Stripe</span>
        </div>

        {/* UK-law-friendly policies */}
        <div className="flex items-start gap-3">
          <span className="text-lg">⚖️</span>
          <span className="text-sm text-slate-700">UK-law-friendly policies</span>
        </div>

        {/* No tracking cookies */}
        <div className="flex items-start gap-3">
          <span className="text-lg">🕵️</span>
          <span className="text-sm text-slate-700">No tracking cookies</span>
        </div>

        {/* Email support */}
        <div className="flex items-start gap-3">
          <span className="text-lg">✉️</span>
          <span className="text-sm text-slate-700">Support via email if you need help</span>
        </div>

        {/* Clear licence terms */}
        <div className="flex items-start gap-3">
          <span className="text-lg">📄</span>
          <span className="text-sm text-slate-700">Clear licence terms</span>
        </div>

      </div>

      <p className="text-xs text-slate-500 pt-2">
        We respect your time and your data.
      </p>
    </section>
  );
}
