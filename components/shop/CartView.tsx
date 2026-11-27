"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { inr } from "@/components/ui/ProductCard";
import { products } from "@/content/products";
import { useCart } from "@/lib/localStore";

export function CartView() {
  const { lines, setQty, remove } = useCart();
  const items = lines.map((l) => ({ ...l, p: products.find((p) => p.id === l.id)! })).filter((x) => x.p);
  const total = items.reduce((s, x) => s + (x.p.price ?? 0) * x.qty, 0);
  if (!items.length) {
    return (
      <div className="flex flex-col items-center gap-sp-24 pb-[140px] pt-[72px] text-center">
        <h2 className="text-[13px] font-medium uppercase tracking-label">Your cart is empty</h2>
        <Button href="/collections/lehengas">Continue shopping</Button>
        <p className="mt-sp-24 text-md text-ink-2">Have an account? <Link href="/account/login" className="underline">Log in</Link> to check out faster.</p>
      </div>
    );
  }
  return (
    <div className="mx-auto grid max-w-[1100px] gap-sp-48 px-margin pb-section lg:grid-cols-[1.6fr_1fr]">
      <ul className="flex flex-col divide-y divide-line">
        {items.map(({ p, qty }) => (
          <li key={p.id} className="flex gap-sp-20 py-sp-20">
            <div className="relative aspect-[2/3] w-[96px] shrink-0 overflow-hidden rounded-md bg-surface-muted"><Image src={p.image} alt="" fill sizes="96px" className="object-cover" /></div>
            <div className="flex flex-1 flex-col gap-sp-10">
              <Link href={`/products/${p.handle}`} className="text-md font-medium uppercase tracking-label hover:underline">{p.name}</Link>
              <p className="text-md">{inr(p.price ?? 0)}</p>
              <div className="flex items-center gap-sp-5">
                <button type="button" aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(p.id, qty - 1)} className="inline-flex size-touch items-center justify-center border border-line-2"><Minus aria-hidden className="size-4" /></button>
                <span aria-live="polite" className="w-10 text-center">{qty}</span>
                <button type="button" aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(p.id, qty + 1)} className="inline-flex size-touch items-center justify-center border border-line-2"><Plus aria-hidden className="size-4" /></button>
              </div>
            </div>
            <button type="button" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)} className="inline-flex size-touch items-center justify-center"><X aria-hidden /></button>
          </li>
        ))}
      </ul>
      <aside aria-label="Order summary" className="h-fit bg-surface-muted p-sp-32">
        <h2 className="mb-sp-20 text-xl uppercase tracking-label">Summary</h2>
        <p className="flex justify-between text-md"><span>Subtotal</span><span>{inr(total)}</span></p>
        <p className="mt-sp-10 text-sm text-ink-2">Shipping and taxes are calculated at checkout.</p>
        <div className="mt-sp-20"><Button block href="/pages/contact">Checkout</Button></div>
      </aside>
    </div>
  );
}
