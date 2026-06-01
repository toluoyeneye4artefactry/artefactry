import { Stripe } from "stripe";
import Link from "next/link";

interface SuccessPageProps {
  searchParams: Promise<{
    session_id?: string;
    [key: string]: string | string[] | undefined;
  }>;
}

export default async function SuccessPage(props: SuccessPageProps) {
  // ⭐ FIX: unwrap the Promise
  const searchParams = await props.searchParams;
  const sessionId = searchParams.session_id;

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const session = sessionId
    ? await stripe.checkout.sessions.retrieve(sessionId)
    : null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10">
      <h1 className="text-3xl font-bold mb-4">Payment successful</h1>

      {session && (
        <p className="text-gray-700 mb-6">
          Thank you for your purchase. A receipt has been sent to{" "}
          <strong>{session.customer_details?.email}</strong>.
        </p>
      )}

      <Link
        href="/dashboard/purchases"
        className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-900"
      >
        View your purchases
      </Link>
    </div>
  );
}
