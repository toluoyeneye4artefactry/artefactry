"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
import Toast from "@/app/_components/ui/Toast";
import TemplatePreview from "../TemplatePreview";

export default function TemplateCard({
  templateId,
  orderId,
  product,
}: {
  templateId: string;
  orderId?: string | null;   // ⭐ FIXED: allow null or undefined
  product: any;
}) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [toast, setToast] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  async function handleDownload() {
    setLoading(true);

    const { data, error } = await supabase.functions.invoke(
      "generate-download-url",
      {
        body: { templateId },
      }
    );

    setLoading(false);

    if (error) {
      setToast("Error generating download link");
      return;
    }

    const url = data?.signedUrl;

    if (url) {
      window.open(url, "_blank");
      setToast("Download started");
    }
  }

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
        {product?.thumbnail_path && (
          <img
            src={product.thumbnail_path}
            alt={product?.title}
            className="w-full h-40 object-cover rounded-md mb-4"
          />
        )}

        <h3 className="text-lg font-semibold">{product?.title}</h3>
        <p className="text-gray-600 text-sm mb-4">
          {product?.description_short}
        </p>

        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            disabled={loading}
            className="flex-1 bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-900 disabled:opacity-50"
          >
            {loading ? "Preparing..." : "Download again"}
          </button>

          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="px-3 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Preview
          </button>
        </div>
      </div>

      <TemplatePreview
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        product={product}
      />

      {toast && <Toast message={toast} />}
    </>
  );
}
