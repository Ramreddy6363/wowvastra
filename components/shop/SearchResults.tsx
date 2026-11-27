"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { ProductGrid } from "./ProductGrid";
import { products } from "@/content/products";

export function SearchResults() {
  const sp = useSearchParams();
  const router = useRouter();
  const q = sp.get("q") ?? "";
  const [val, setVal] = useState(q);
  const t = q.trim().toLowerCase();
  const results = t ? products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(t)) : [];
  return (
    <>
      <form role="search" onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(val.trim())}`); }} className="mx-auto mb-sp-48 flex max-w-[640px] items-center gap-sp-5 border border-line-2 px-sp-16">
        <label htmlFor="q" className="sr-only">Search</label>
        <input id="q" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Search" className="h-control flex-1 bg-transparent text-lg" />
        {val && <button type="button" aria-label="Clear search" onClick={() => setVal("")} className="inline-flex size-touch items-center justify-center"><X aria-hidden className="size-4" /></button>}
        <button type="submit" aria-label="Search" className="inline-flex size-touch items-center justify-center"><Search aria-hidden className="size-5" /></button>
      </form>
      {q ? <ProductGrid products={results} /> : <p className="px-margin pb-section text-center text-ink-2">Enter a search term to see results.</p>}
    </>
  );
}
