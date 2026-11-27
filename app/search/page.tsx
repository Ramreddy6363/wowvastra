import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/shop/SearchResults";

export const metadata: Metadata = { title: "Search results", robots: { index: false } };

export default function SearchPage() {
  return (
    <>
      <h1 className="px-margin py-sp-48 text-center text-h1 font-normal uppercase tracking-heading text-brand">Search results</h1>
      <Suspense fallback={<p className="px-margin pb-section text-center text-ink-2" role="status">Loading results</p>}><SearchResults /></Suspense>
    </>
  );
}
