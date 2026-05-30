import Link from "next/link";
import clsx from "clsx";

export default function NavItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "block px-3 py-2 rounded-md text-sm font-medium transition-all",
        active
          ? "bg-gray-200 text-gray-900"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      )}
    >
      {label}
    </Link>
  );
}
