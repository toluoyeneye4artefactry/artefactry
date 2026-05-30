"use client";

export default function BuyButton({ slug }: { slug: string }) {
  async function startCheckout() {
    const res = await fetch(`/api/checkout?template_id=${slug}`);
    const data = await res.json();

    if (data.url) {
      window.location.href = data.url;
    } else {
      console.error("Checkout error:", data);
    }
  }

  return (
    <button
      onClick={startCheckout}
      className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
    >
      Buy Now
    </button>
  );
}
