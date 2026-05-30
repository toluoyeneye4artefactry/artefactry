export default function WhatsInsideGrid({ images }: { images?: string[] }) {
  if (!images || images.length === 0) return null;

  return (
    <section className="pt-10 border-t border-slate-200">
      <h2 className="text-sm font-semibold text-slate-800 mb-4">
        What’s inside
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            className="w-full h-32 object-cover rounded-lg border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    </section>
  );
}
