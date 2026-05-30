"use client";

import Modal from "@/app/_components/ui/Modal";

export default function TemplatePreview({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product: any;
}) {
  if (!product) return null;

  const images = product.preview_images || [];

  return (
    <Modal open={open} onClose={onClose} title={product.title}>
      <div className="space-y-4">
        {images.length > 0 ? (
          images.map((src: string, i: number) => (
            <img
              key={i}
              src={src}
              alt={`${product.title} preview ${i + 1}`}
              className="w-full rounded-md border border-gray-200"
            />
          ))
        ) : (
          <p className="text-gray-600 text-sm">No preview images available.</p>
        )}

        <p className="text-gray-700 text-sm">{product.description_short}</p>
      </div>
    </Modal>
  );
}
