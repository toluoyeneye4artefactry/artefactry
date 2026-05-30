import { ReactNode } from "react";
import clsx from "clsx";

export default function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "bg-white rounded-xl border border-gray-200 shadow-sm",
        "p-6 transition-all duration-150",
        "hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
