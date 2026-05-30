"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

export default function SiteHeader() {
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    async function check() {
      const { data } = await supabase.auth.getUser();
      setIsAuthed(!!data.user);
    }

    check();
  }, []);

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* BRAND BLOCK */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">
            The Artefact Registry
          </span>
          <span className="text-[11px] uppercase tracking-[0.14em] text-slate-500">
            Business Templates
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          <Link href="/templates" className="hover:text-slate-900">
            Templates
          </Link>
          <Link href="/pricing" className="hover:text-slate-900">
            Pricing
          </Link>
        </nav>

        {/* AUTH BUTTONS */}
        <div className="flex items-center gap-3">
          {isAuthed ? (
            <>
              <Link
                href="/dashboard"
                className="text-sm text-slate-700 hover:text-slate-900"
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard"
                className="text-sm px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800"
              >
                Open app
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/auth"
                className="text-sm px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800"
              >
                Sign in
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
