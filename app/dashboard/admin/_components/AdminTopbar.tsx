"use client";

export default function AdminTopbar() {
  return (
    <header className="h-14 border-b border-gray-200 bg-white flex items-center justify-between px-6">
      <div className="text-sm font-medium text-gray-800">
        Artefactry · Admin dashboard
      </div>
      <div className="text-xs text-gray-500">Internal tools</div>
    </header>
  );
}
