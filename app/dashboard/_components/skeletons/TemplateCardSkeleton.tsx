export default function TemplateCardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 animate-pulse">
      <div className="w-full h-44 bg-gray-200 rounded-md mb-4" />

      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-3 bg-gray-200 rounded w-1/2 mb-4" />

      <div className="flex gap-2 mb-4">
        <div className="h-5 w-10 bg-gray-200 rounded" />
        <div className="h-5 w-10 bg-gray-200 rounded" />
      </div>

      <div className="h-9 bg-gray-200 rounded w-full" />
    </div>
  );
}
