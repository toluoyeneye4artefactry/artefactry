import React from "react";

//
// Shared cell props
//
interface CellProps {
  children: React.ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
}

//
// Table wrapper
//
export function Table({ children }: { children: React.ReactNode }) {
  return (
    <table className="min-w-full divide-y divide-gray-200">{children}</table>
  );
}

//
// Table Head
//
export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="bg-gray-50">
      <tr>{children}</tr>
    </thead>
  );
}

//
// Table Header Cell (TH)
//
export function TH({ children, align = "left", className = "" }: CellProps) {
  return (
    <th
      className={`px-4 py-3 text-sm font-semibold text-gray-700 text-${align} ${className}`}
    >
      {children}
    </th>
  );
}

//
// Table Body
//
export function TBody({ children }: { children: React.ReactNode }) {
  return <tbody className="divide-y divide-gray-200">{children}</tbody>;
}

//
// Table Row
//
export function TR({ children }: { children: React.ReactNode }) {
  return <tr>{children}</tr>;
}

//
// Table Data Cell (TD)
//
export function TD({ children, align = "left", className = "" }: CellProps) {
  return (
    <td
      className={`px-4 py-3 text-sm text-gray-700 text-${align} ${className}`}
    >
      {children}
    </td>
  );
}
