// app/dashboard/purchases/page.tsx
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export default async function PurchasesPage() {
  // Ensure cookies() runs in a Server Component
  await cookies();

  // Use your fixed Supabase SSR client
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-semibold mb-2">Please sign in</h1>
          <p className="text-gray-600 mb-6">
            You need to be logged in to view your purchases.
          </p>

          <a
            href="/auth/sign-in"
            className="inline-flex items-center px-4 py-2 rounded-md bg-black text-white text-sm font-medium hover:bg-gray-900"
          >
            Sign in
          </a>
        </div>
      </div>
    );
  }

  const { data: purchases } = await supabase
    .from("purchases")
    .select("id, template_slug, order_id, created_at")
    .eq("email", user.email)
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Your Purchases</h1>

        <ol className="relative border-l border-gray-200 space-y-6">
          {purchases?.map((purchase) => (
            <li key={purchase.id} className="ml-4">
              <div className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-blue-500 border border-white" />
              <time className="text-xs text-gray-500">
                {new Date(purchase.created_at).toLocaleString()}
              </time>
              <h3 className="text-sm font-semibold mt-1">
                {purchase.template_slug.replace(/-/g, " ")}
              </h3>
              <p className="text-xs text-gray-500">
                Order ID: {purchase.order_id}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
