export default function PerfectForBadge({ text }: { text?: string }) {
  if (!text) return null;

  return (
    <div className="mt-2 text-[11px] text-slate-500 italic">
      <span className="font-semibold text-slate-600">Perfect for:</span> {text}
    </div>
  );
}
