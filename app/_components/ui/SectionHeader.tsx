export default function SectionHeader({ title, description }: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold">{title}</h2>
      {description && (
        <p className="text-gray-600 mt-1">{description}</p>
      )}
    </div>
  );
}
