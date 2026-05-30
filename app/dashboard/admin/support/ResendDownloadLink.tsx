"use client";

export default function ResendDownloadLink({
  userId,
  purchases,
}: {
  userId: string;
  purchases: any[];
}) {
  async function resend(slug: string) {
    await fetch("/api/download-link", {
      method: "POST",
      body: JSON.stringify({ userId, slug }),
    });

    alert("Download link resent.");
  }

  return (
    <div>
      <h3 className="font-medium text-gray-800 mb-2">Resend download link</h3>

      {purchases.length === 0 ? (
        <p className="text-sm text-gray-500">No purchases to resend.</p>
      ) : (
        <ul className="text-sm space-y-1">
          {purchases.map((p) => (
            <li key={p.id} className="flex justify-between">
              <span>{p.template_slug}</span>
              <button
                onClick={() => resend(p.template_slug)}
                className="text-blue-600 hover:underline"
              >
                Resend
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
