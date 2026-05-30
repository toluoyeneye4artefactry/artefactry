"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { Table, THead, TH, TBody, TR, TD } from "@/app/_components/ui/Table";
import Modal from "@/app/_components/ui/Modal";
import EmptyState from "@/app/_components/ui/EmptyState";
import Skeleton from "@/app/_components/ui/Skeleton";
import Toast from "@/app/_components/ui/Toast";
import SearchBar from "@/app/_components/ui/SearchBar";

export default function PurchaseHistoryView() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user?.email) {
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("purchases")
        .select("id, template_slug, order_id, created_at, email")
        .eq("email", user.email)
        .order("created_at", { ascending: false });

      setPurchases(data || []);
      setLoading(false);
    }

    load();
  }, []);

  const filtered = purchases.filter((p) =>
    p.template_slug.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search purchases..."
        />
        <EmptyState
          title="No purchases found"
          description="Try a different search term."
        />
      </>
    );
  }

  return (
    <>
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search purchases..."
      />

      <Table>
        <THead>
          <TH>Order ID</TH>
          <TH>Template</TH>
          <TH>Date</TH>
          <TH align="right">Actions</TH>
        </THead>

        <TBody>
          {filtered.map((p) => (
            <TR key={p.id}>
              <TD>{p.order_id}</TD>
              <TD>{p.template_slug}</TD>
              <TD>{new Date(p.created_at).toLocaleString()}</TD>
              <TD align="right">
                <button
                  className="text-blue-600 hover:underline"
                  onClick={() => {
                    setSelected(p);
                    setOpen(true);
                  }}
                >
                  View
                </button>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Order details"
      >
        {selected && (
          <div className="space-y-2">
            <p>
              <strong>Order ID:</strong> {selected.order_id}
            </p>
            <p>
              <strong>Template:</strong> {selected.template_slug}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(selected.created_at).toLocaleString()}
            </p>

            <button
              className="text-blue-600 hover:underline mt-4"
              onClick={() => {
                navigator.clipboard.writeText(selected.order_id);
                setToast("Order ID copied");
              }}
            >
              Copy Order ID
            </button>
          </div>
        )}
      </Modal>

      {toast && <Toast message={toast} />}
    </>
  );
}
