import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonProps = {
  as?: "button" | "a";
  href?: string;
  loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Button({
  as = "button",
  href,
  loading = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = clsx(
    "inline-flex items-center justify-center",
    "px-4 py-2 rounded-md text-sm font-medium",
    "text-white bg-[#007BFF]",
    "hover:bg-[#006AE0]",
    "active:scale-95",
    "transition-all duration-150",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    className
  );

  if (as === "a") {
    return (
      <a href={href} className={baseStyles} {...props}>
        {loading ? "Please wait…" : children}
      </a>
    );
  }

  return (
    <button className={baseStyles} disabled={loading || props.disabled} {...props}>
      {loading ? "Please wait…" : children}
    </button>
  );
}
