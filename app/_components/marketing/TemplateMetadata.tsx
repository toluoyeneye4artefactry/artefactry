export default function TemplateMetadata({
  version,
  lastUpdated,
  fileTypes,
  tags,
}: {
  version?: string;
  lastUpdated?: string;
  fileTypes?: string[];
  tags?: string[];
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
      <h3 className="text-sm font-semibold text-slate-800">Template details</h3>

      <div className="text-xs text-slate-600 space-y-1">
        {version && (
          <p>
            <span className="font-semibold">Version:</span> {version}
          </p>
        )}

        {lastUpdated && (
          <p>
            <span className="font-semibold">Last updated:</span> {lastUpdated}
          </p>
        )}

        {fileTypes && fileTypes.length > 0 && (
          <p>
            <span className="font-semibold">File types:</span>{" "}
            {fileTypes.join(", ")}
          </p>
        )}

        {tags && tags.length > 0 && (
          <p>
            <span className="font-semibold">Tags:</span> {tags.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
