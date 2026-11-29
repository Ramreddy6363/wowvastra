"use client";
import { Check, Heart, Share2 } from "lucide-react";
import { motion } from "@/lib/motion-config";
import { useState } from "react";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { Button } from "@/components/ui/Button";
import { inr } from "@/components/ui/ProductCard";
import { useCart, useWishlist } from "@/lib/localStore";
import type { Product } from "@/lib/types";

const sections = [
  ["Product details", "Hand-embroidered and finished in our atelier. Dry clean only. Colour may vary slightly by screen."],
  ["Shipping / packaging & returns", "Made-to-order pieces are dispatched insured, with packaging that protects the embroidery. Please see our delivery and returns pages for details."],
  ["Disclaimer", "Product colour and embellishment placement can vary slightly because each piece is handcrafted."],
  ["Legal", "All designs are the intellectual property of Wow Vastra."],
] as const;

export function ProductDetails({ product }: { product: Product }) {
  const [open, setOpen] = useState(0);
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const addToBag = () => { setPhase("loading"); setTimeout(() => { add(product.id); setPhase("done"); setTimeout(() => setPhase("idle"), motion.addToBagSuccess ? 1200 : 0); }, 400); };
  const { ids, toggle } = useWishlist();
  const { add } = useCart();
  const wished = ids.includes(product.id);
  return (
    <div className="flex flex-col gap-sp-20">
      <p className="text-xs uppercase tracking-button text-ink-2">{product.category}</p>
      <div className="flex items-start justify-between gap-sp-16">
        <h1 className="min-w-0 break-words text-[22px] font-normal uppercase leading-tight tracking-label text-brand md:text-h1">{product.name}</h1>
        <div className="flex shrink-0 -mr-sp-10">
          <button type="button" aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wished} onClick={() => toggle(product.id)} className="inline-flex size-touch items-center justify-center"><Heart aria-hidden className={`transition-[fill] duration-150 ${wished ? "fill-ink" : ""}`} strokeWidth={1.5} /></button>
          <button type="button" aria-label="Share" onClick={() => navigator.share?.({ title: product.name, url: location.href }).catch(() => {})} className="inline-flex size-touch items-center justify-center"><Share2 aria-hidden strokeWidth={1.5} /></button>
        </div>
      </div>
      <p className="text-md text-ink-2">{product.description}</p>
      <p className="text-md">Colour: {product.colour}</p>
      <p className="text-md">Made to order 8-10 weeks</p>
      <p className="text-xl">{product.price ? inr(product.price) : <span className="text-md underline underline-offset-4">PRICE ON REQUEST</span>}</p>
      <div className="flex flex-col gap-sp-10">
        <Button block href="/pages/contact">Virtual try-on</Button>
        {product.price && !product.soldOut ? <Button block variant="outline" loading={phase === "loading"} onClick={addToBag}>{phase === "done" ? <><Check aria-hidden className="size-4" />Added</> : "Add to bag"}</Button> : <Button block variant="outline" href="/pages/contact">Enquire now</Button>}
        {!product.price && <span className="sr-only" />}
        <p role="status" className="text-sm text-ok">{phase === "done" ? "Added to your bag." : ""}</p>
      </div>
      <div className="mt-sp-10 border-t border-line">
        {sections.map(([t, b], k) => <AccordionItem key={t} title={t.toUpperCase()} open={open === k} onToggle={() => setOpen(open === k ? -1 : k)}>{b}</AccordionItem>)}
      </div>
    </div>
  );
}
