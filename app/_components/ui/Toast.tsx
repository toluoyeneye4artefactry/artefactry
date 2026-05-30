"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

export default function Toast({
  message,
  type = "success",
  duration = 3000,
}: {
  message: string;
  type?: "success" | "error";
  duration?: number;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(t);
  }, [duration]);

  if (!visible) return null;

  return (
    <div
      className={clsx(
        "fixed bottom-6 right-6 px-4 py-3 rounded-md shadow-md text-sm",
        type === "success"
          ? "bg-green-600 text-white"
          : "bg-red-600 text-white"
      )}
    >
      {message}
    </div>
  );
}
