"use client";

import clsx from "clsx";

const categoryStyles: Record<string, { color: string; icon: string }> = {
  "Branding": { color: "bg-blue-100 text-blue-700", icon: "🎨" },
  "Marketing": { color: "bg-green-100 text-green-700", icon: "📣" },
  "Strategy": { color: "bg-purple-100 text-purple-700", icon: "🧠" },
  "Research": { color: "bg-yellow-100 text-yellow-700", icon: "🔍" },
};

export default function CategoryChips({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string | null;
  onChange: (value: string | null) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={clsx(
          "px-3 py-1.5 text-xs rounded-full border",
          active === null ? "bg-black text-white border-black" : "bg-white hover:bg-gray-50"
        )}
      >
        All
      </button>

      {categories.map((cat) => {
        const style = categoryStyles[cat] || {
          color: "bg-gray-100 text-gray-700",
          icon: "📁",
        };

        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            className={clsx(
              "px-3 py-1.5 text-xs rounded-full border flex items-center gap-1",
              active === cat ? "bg-black text-white border-black" : style.color
            )}
          >
            <span>{style.icon}</span>
            {cat}
          </button>
        );
      })}
    </div>
  );
}
