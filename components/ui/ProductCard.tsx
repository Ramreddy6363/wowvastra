"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, ImageOff } from "lucide-react";
import { motion } from "@/lib/motion-config";
import { useState } from "react";
import { Badge } from "./small";
import type { Product } from "@/lib/types";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function ProductCard({ product, wished, onWish, priority }: { product: Product; wished?: boolean; onWish?: (id: string) => void; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [said, setSaid] = useState("");
  const second = product.images?.[0];
  return (
    <article className="group relative flex flex-col gap-[10px] text-center focus-within:[&_h3]:underline">
      <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-surface-muted">
        {failed ? (
          <div role="img" aria-label="Image unavailable" className="flex size-full items-center justify-center text-ink-2"><ImageOff aria-hidden /></div>
        ) : (
          <>
            <Image src={product.image} alt={`${product.name}`} fill sizes="(min-width:1024px) 25vw, (min-width:834px) 33vw, 50vw" priority={priority} onError={() => setFailed(true)} onLoad={() => setLoaded(true)}
              className={`object-cover transition-[opacity,scale] duration-300 ease-in-out group-hover:scale-[1.03] group-focus-within:scale-[1.03] motion-reduce:transform-none ${product.soldOut ? "opacity-50" : motion.imageFade && !loaded ? "opacity-0" : "opacity-100"}`} />
            {second && <Image src={second} alt="" fill sizes="25vw" className="object-cover opacity-0 transition-[opacity,scale] duration-300 ease-in-out group-hover:scale-[1.03] group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transform-none" />}
          </>
        )}
        {product.soldOut && <div className="absolute left-sp-10 top-sp-10"><Badge>Sold out</Badge></div>}
      </div>
      <div className="flex flex-col gap-[5px]">
      <p className="text-[10px] uppercase leading-[10px] tracking-button text-ink-2">{product.category}</p>
      <h3 className="line-clamp-2 text-[13px] font-normal leading-[17px] tracking-[0.3px] underline decoration-transparent decoration-0 underline-offset-4 transition-[text-decoration-thickness,text-decoration-color] duration-100 group-hover:decoration-current group-hover:decoration-1 group-focus-within:decoration-current group-focus-within:decoration-1">
        <Link href={`/products/${product.handle}`} className="after:absolute after:inset-0">{product.name}</Link>
      </h3>
      {product.price ? <p className="text-xs leading-[12px] tracking-[0.5px]">{inr(product.price)}</p> : <p className="text-xs uppercase leading-[12px] tracking-[0.5px] underline underline-offset-4">Price on request</p>}
      </div>
      <button type="button" aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={wished} onClick={() => { onWish?.(product.id); if (motion.wishlistPulse) setPulse((p) => p + 1); setSaid(wished ? "Removed from wishlist" : "Added to wishlist"); }}
        className="absolute right-sp-5 top-sp-5 z-10 inline-flex size-touch items-center justify-center rounded-pill bg-surface/80 transition-colors hover:bg-surface">
        <Heart key={pulse} aria-hidden className={`size-5 transition-[fill] duration-150 ${wished ? "fill-ink" : ""} ${pulse ? "animate-heart" : ""}`} strokeWidth={1.5} />
      </button>
      <span className="sr-only" role="status">{said}</span>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden className={`flex flex-col gap-sp-10 ${motion.skeletonPulse ? "animate-skeleton" : ""}`}>
      <div className="aspect-[2/3] rounded-md bg-surface-strong" />
      <div className="mx-auto h-sp-10 w-1/3 bg-surface-strong" />
      <div className="mx-auto h-sp-16 w-2/3 bg-surface-strong" />
    </div>
  );
}
