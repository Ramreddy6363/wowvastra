"use client";
import { useMemo, useRef, useState } from "react";
import { LayoutGrid, Rows3, X } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/small";
import { useWishlist } from "@/lib/localStore";
import { useExitTransition } from "@/lib/useExitTransition";
import type { Product } from "@/lib/types";

const PAGE = 12;
const sorts = [["relevance", "Relevance"], ["price-asc", "Price, low to high"], ["price-desc", "Price, high to low"], ["name", "Name, A to Z"]] as const;

export function ProductGrid({ products, emptyAction = true }: { products: Product[]; emptyAction?: boolean }) {
  const { ids, toggle } = useWishlist();
  const [sort, setSort] = useState<(typeof sorts)[number][0]>("relevance");
  const [cats, setCats] = useState<string[]>([]);
  const [filter, setFilter] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [dense, setDense] = useState(true);
  const [announce, setAnnounce] = useState("");
  const filterBtn = useRef<HTMLButtonElement>(null);
  const { mounted: filterMounted, closing: filterClosing } = useExitTransition(filter);

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products]);
  const list = useMemo(() => {
    const f = cats.length ? products.filter((p) => cats.includes(p.category)) : products;
    const s = [...f];
    if (sort === "price-asc") s.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") s.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "name") s.sort((a, b) => a.name.localeCompare(b.name));
    return s;
  }, [products, cats, sort]);

  const closeFilter = () => { setFilter(false); filterBtn.current?.focus(); };
  const toggleCat = (c: string) => { setCats((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c])); setShown(PAGE); };

  if (!products.length) return <Empty action={emptyAction} />;

  return (
    <div className="pb-[72px]">
      <div className="flex h-[44px] flex-wrap items-center justify-between gap-sp-16 border-y border-line px-sp-16 py-0">
        <button ref={filterBtn} type="button" aria-expanded={filter} onClick={() => setFilter(true)} className="relative text-[11px] font-semibold uppercase leading-[16px] tracking-label after:absolute after:-inset-y-sp-16 after:inset-x-0 hover:opacity-70">Show filter</button>
        <div className="flex items-center gap-sp-16">
          <p className="text-[11px] uppercase tracking-label text-ink-2">{list.length} looks</p>
          <label className="flex items-center gap-sp-10 text-[11px] font-semibold uppercase tracking-label">Sort by
            <select value={sort} onChange={(e) => { setSort(e.target.value as typeof sort); setAnnounce(`Sorted by ${e.target.selectedOptions[0].text}`); }} className="h-[32px] border-0 bg-surface px-sp-5 text-xs normal-case">
              {sorts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
          <div className="hidden gap-sp-5 lg:flex" role="group" aria-label="Grid size">
            <button type="button" aria-label="Four columns" aria-pressed={dense} onClick={() => setDense(true)} className={`inline-flex size-touch items-center justify-center ${dense ? "bg-chip" : ""}`}><LayoutGrid aria-hidden className="size-4" /></button>
            <button type="button" aria-label="Three columns" aria-pressed={!dense} onClick={() => setDense(false)} className={`inline-flex size-touch items-center justify-center ${!dense ? "bg-chip" : ""}`}><Rows3 aria-hidden className="size-4" /></button>
          </div>
        </div>
      </div>
      {list.length === 0 ? <Empty action={false} /> : (
        <ul className={`grid grid-cols-2 gap-x-[8px] gap-y-[28px] px-sp-16 pt-[36px] md:grid-cols-3 ${dense ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {list.slice(0, shown).map((p, k) => <li key={p.id}><ProductCard product={p} priority={k < 4} wished={ids.includes(p.id)} onWish={toggle} /></li>)}
        </ul>
      )}
      {shown < list.length && (
        <div className="mt-[36px] flex justify-center"><Button variant="outline" onClick={() => { const n = Math.min(shown + PAGE, list.length); setShown(n); setAnnounce(`Showing ${n} of ${list.length} looks`); }}>View more</Button></div>
      )}
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
      {filterMounted && (
        <div role="dialog" aria-modal="true" aria-label="Filters" className="fixed inset-0 z-50 flex" onKeyDown={(e) => e.key === "Escape" && closeFilter()}>
          <div className={`flex w-[320px] max-w-full flex-col gap-sp-20 overflow-y-auto bg-surface p-sp-20 ${filterClosing ? "animate-drawer-out" : "animate-drawer-in"}`}>
            <div className="flex items-center justify-between"><h2 className="text-xl uppercase tracking-label">Filter</h2><button type="button" autoFocus aria-label="Close filters" onClick={closeFilter} className="inline-flex size-touch items-center justify-center"><X aria-hidden /></button></div>
            <fieldset><legend className="mb-sp-10 text-sm uppercase tracking-label text-ink-2">Category</legend>
              <div className="flex flex-wrap gap-sp-10">{categories.map((c) => <Chip key={c} active={cats.includes(c)} onClick={() => toggleCat(c)}>{c}</Chip>)}</div></fieldset>
            <div className="mt-auto flex gap-sp-10"><Button variant="outline" onClick={() => setCats([])}>Clear</Button><Button onClick={closeFilter}>View {list.length}</Button></div>
          </div>
          <button type="button" aria-label="Close filters" tabIndex={-1} onClick={closeFilter} className={`flex-1 bg-overlay ${filterClosing ? "animate-fade-out" : "animate-fade-in"}`} />
        </div>
      )}
    </div>
  );
}

function Empty({ action }: { action: boolean }) {
  return (
    <div className="flex flex-col items-center gap-sp-20 px-margin py-sp-96 text-center">
      <p className="text-xl uppercase tracking-label">No looks match your search</p>
      <p className="text-md text-ink-2">Try a different search or browse our collections.</p>
      {action && <Button href="/collections/lehengas">Continue shopping</Button>}
    </div>
  );
}
