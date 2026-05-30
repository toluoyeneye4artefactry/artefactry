export default function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-slate-500 mb-3 uppercase">
            DIGITAL TEMPLATE REGISTRY
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            Premium, ready-to-use artefacts for modern teams.
          </h1>
          <p className="text-sm md:text-base text-slate-600 mb-6">
            Artefactry is your curated library of high-quality digital templates—
            from strategy docs to workshop canvases—designed to help you move
            faster without starting from a blank page.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
            >
              Browse templates
            </a>
            <a
              href="#templates"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-slate-300 text-sm text-slate-700 hover:bg-slate-50"
            >
              See what’s inside
            </a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
            <div className="h-40 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-600 mb-4" />
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 bg-slate-200 rounded-full" />
              <div className="h-2.5 w-1/2 bg-slate-200 rounded-full" />
              <div className="h-2.5 w-2/3 bg-slate-200 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
