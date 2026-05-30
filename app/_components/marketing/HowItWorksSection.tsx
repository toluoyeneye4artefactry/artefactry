export default function HowItWorksSection() {
  const steps = [
    {
      title: "Browse the registry",
      body: "Explore a curated set of working artefacts used by real teams.",
    },
    {
      title: "Pick a starting point",
      body: "Choose the template that best fits your current project or conversation.",
    },
    {
      title: "Make it your own",
      body: "Download, duplicate, and adapt the artefact to your context.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">How Artefactry works.</h2>
          <p className="text-sm text-slate-600">
            A simple flow designed to get you from idea to artefact quickly.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Step {i + 1}
              </div>
              <h3 className="text-sm font-semibold mb-1">{s.title}</h3>
              <p className="text-xs text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
