"use client";

import { useEffect } from "react";

export default function GalleryModal({
  open,
  onClose,
  imageUrl,
}: {
  open: boolean;
  onClose: () => void;
  imageUrl: string;
}) {
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="max-w-4xl w-full mx-4 animate-fadeIn">
        <div className="flex justify-end mb-2">
          <button
            onClick={onClose}
            className="text-white text-sm bg-black/40 px-3 py-1 rounded-full hover:bg-black/60"
          >
            Close
          </button>
        </div>

        <img
          src={imageUrl}
          className="w-full rounded-xl shadow-2xl border border-slate-700"
          alt="Gallery preview"
        />
      </div>
    </div>
  );
}
