export default function EmptyState({
  title = "Nothing here yet",
  description = "You haven’t added anything to this section.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="text-center py-20">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
