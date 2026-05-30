"use client";

import { useEffect, useState, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import TemplateCard from "../_components/cards/TemplateCard";
import Skeleton from "@/app/_components/ui/Skeleton";
import EmptyState from "@/app/_components/ui/EmptyState";
import SearchBar from "@/app/_components/ui/SearchBar";
import CategoryChips from "@/app/_components/ui/CategoryChips";

export default function DownloadsView() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user?.email) {
        setLoading(false);
        return;
      }

      const { data: purchasesData } = await supabase
        .from("purchases")
        .select("id, template_slug, order_id, created_at")
        .eq("email", user.email)
        .order("created_at", { ascending: false });

      const { data: productData } = await supabase
        .from("v_artefact_products")
        .select("slug, title, thumbnail_path, description_short, category");

      setPurchases(purchasesData || []);
      setProducts(productData || []);
      setLoading(false);
    }

    load();
  }, []);

  const productMap = useMemo(
    () => Object.fromEntries(products.map((p) => [p.slug, p])),
    [products]
  );

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          products
            .map((p) => p.category)
            .filter((c) => typeof c === "string" && c.trim().length > 0)
        )
      ) as string[],
    [products]
  );

  const filtered = purchases.filter((p) => {
    const product = productMap[p.template_slug];
    if (!product) return false;

    const matchesSearch = product.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      !category || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search downloads..."
        />
        <CategoryChips
          categories={categories}
          active={category}
          onChange={setCategory}
        />
        <EmptyState
          title="No matching downloads"
          description="Try a different search term or category."
        />
      </>
    );
  }

  return (
    <div>
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search downloads..."
      />
      <CategoryChips
        categories={categories}
        active={category}
        onChange={setCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((purchase) => (
          <TemplateCard
            key={purchase.id}
            templateId={purchase.template_slug}
            orderId={purchase.order_id}
            product={productMap[purchase.template_slug]}
          />
        ))}
      </div>
    </div>
  );
}
