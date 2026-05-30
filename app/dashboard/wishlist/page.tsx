"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import DashboardShell from "@/app/_components/layout/DashboardShell";
import EmptyState from "@/app/_components/ui/EmptyState";
import TemplateCard from "../_components/cards/TemplateCard";

export default function WishlistPage() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [items, setItems] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { data: wishlist } = await supabase
        .from("wishlist")
        .select("template_slug")
        .eq("user_id", user?.id);

      const { data: productData } = await supabase
        .from("v_artefact_products")
        .select("*");

      setItems(wishlist || []);
      setProducts(productData || []);
    }

    load();
  }, []);

  const productMap = Object.fromEntries(products.map((p) => [p.slug, p]));

  if (items.length === 0) {
    return (
      <DashboardShell>
        <EmptyState
          title="No favourites yet"
          description="Save templates to your wishlist to view them here."
        />
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <h1 className="text-2xl font-semibold mb-6">Your favourites</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <TemplateCard
            key={item.template_slug}
            templateId={item.template_slug}
            orderId={null}
            product={productMap[item.template_slug]}
          />
        ))}
      </div>
    </DashboardShell>
  );
}
