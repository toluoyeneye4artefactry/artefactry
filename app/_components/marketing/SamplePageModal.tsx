"use client";

import { useEffect } from "react";

export default function SamplePageModal({
  open,
  onClose,
  pdfUrl,
}: {
  open: boolean;
  onClose: () => void;
  pdfUrl: string;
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full mx-4 overflow-hidden animate-fadeIn">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
          <h2 className="text-sm font-semibold text-slate-800">Sample Page</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 text-sm"
          >
            Close
          </button>
        </div>

        <div className="w-full h-[70vh] bg-slate-100">
          <iframe
            src={`${pdfUrl}#page=1&zoom=100`}
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
