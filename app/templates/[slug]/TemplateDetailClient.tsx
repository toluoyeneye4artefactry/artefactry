"use client";

import SectionHeader from "../../_components/marketing/SectionHeader";
import RelatedTemplates from "../../_components/templates/RelatedTemplates";
import TrustReassurance from "@/app/_components/marketing/TrustReassurance";

const BRAND_BLUE = "#007BFF";

interface TemplateDetailClientProps {
  template: any;
  related: any[];
}

export default function TemplateDetailClient({
  template,
  related,
}: TemplateDetailClientProps) {
  return (
    <div className="space-y-20">

      {/* HEADER */}
      <header className="space-y-3">
        <p className="text-sm text-slate-500 uppercase tracking-wide">
          {template.category}
        </p>

        <h1 className="text-3xl font-semibold tracking-tight">
          {template.title}
        </h1>

        <p className="text-slate-600 max-w-xl leading-relaxed">
          Download a professionally designed DOCX file you can edit immediately.
          Your download link is valid for 24 hours — request a fresh link anytime.
        </p>

        <a
          href={`/api/checkout?template=${template.slug}`}
          className="inline-block mt-4 px-6 py-3 rounded-full bg-[#007BFF] text-white text-sm font-medium hover:bg-[#0066d6] transition shadow-sm"
        >
          Get this template — £24.99
        </a>
      </header>

      {/* DIVIDER */}
      <div className="h-px bg-[#007BFF]/10" />

      {/* WHAT'S INSIDE */}
      <section className="space-y-6">
        <SectionHeader
          title="What’s inside"
          subtitle="You’ll receive a clean, structured DOCX file designed for real‑world business use. Your download link is valid for 24 hours, and you can request a new one anytime."
        />

        <p className="text-sm text-slate-700 leading-relaxed max-w-xl">
          A concise, practical template built for SMEs — structured headings,
          clear sections, and a layout that’s easy to adapt to your workflow.
        </p>
      </section>

      {/* DIVIDER */}
      <div className="h-px bg-[#007BFF]/10" />

      {/* WHO IT'S FOR */}
      <section className="space-y-6">
        <SectionHeader title="Who it’s for" />

        <p className="text-sm text-slate-700 leading-relaxed max-w-xl">
          This template is designed for consultants, founders, product teams,
          and operators who need a clear, structured artefact they can use
          immediately without reinventing the wheel.
        </p>
      </section>

      {/* DIVIDER */}
      <div className="h-px bg-[#007BFF]/10" />

      {/* RELATED TEMPLATES */}
      <RelatedTemplates templates={related} />

      {/* DIVIDER */}
      <div className="h-px bg-[#007BFF]/10" />

      {/* TRUST & REASSURANCE — SHARED COMPONENT */}
      <TrustReassurance />
    </div>
  );
}
