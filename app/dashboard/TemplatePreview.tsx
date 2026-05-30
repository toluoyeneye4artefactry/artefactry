"use client";

import { useEffect } from "react";

export default function TemplatePreview({
  title,
  description,
  imageSrc,
  onClose,
  onDownload,
  downloadUrl,
  loading,
}: {
  title: string;
  description: string;
  imageSrc: string;
  onClose: () => void;
  onDownload: () => void;
  downloadUrl: string | null;
  loading: boolean;
}) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-50 bg-white rounded-2xl shadow-xl max-w-3xl w-full mx-4 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 bg-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2 p-6 flex flex-col">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2 className="text-xl font-semibold">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-sm"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">{description}</p>

            <button
              type="button"
              onClick={onDownload}
              disabled={loading}
              className="mt-auto inline-flex items-center px-4 py-2 rounded-md bg-black text-white text-sm font-medium disabled:opacity-50"
            >
              {loading ? "Generating link…" : "Download template"}
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                target="_blank"
                className="mt-3 text-blue-600 underline text-xs"
              >
                Open download link
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
