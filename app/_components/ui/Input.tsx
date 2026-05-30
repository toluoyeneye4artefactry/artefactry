import { InputHTMLAttributes } from "react";
import clsx from "clsx";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        {...props}
        className={clsx(
          "w-full px-4 py-2 rounded-md border text-sm",
          "border-gray-300 focus:border-[#007BFF] focus:ring-[#007BFF]",
          "transition-all duration-150 outline-none",
          error && "border-red-500",
          className
        )}
      />

      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
