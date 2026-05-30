"use client";

import { useState } from "react";

export default function AvatarUpload({
  avatarUrl,
  onUpload,
}: {
  avatarUrl: string | null;
  onUpload: (file: File) => void;
}) {
  const [preview, setPreview] = useState(avatarUrl);

  function handleChange(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    onUpload(file);
  }

  return (
    <div className="flex items-center gap-4">
      <img
        src={preview || "/default-avatar.png"}
        className="w-16 h-16 rounded-full border object-cover"
      />
      <label className="text-sm text-blue-600 cursor-pointer hover:underline">
        Change avatar
        <input type="file" className="hidden" onChange={handleChange} />
      </label>
    </div>
  );
}
