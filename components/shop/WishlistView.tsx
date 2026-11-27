"use client";
import { ProductGrid } from "./ProductGrid";
import { products } from "@/content/products";
import { useWishlist } from "@/lib/localStore";

export function WishlistView() {
  const { ids } = useWishlist();
  const list = products.filter((p) => ids.includes(p.id));
  if (!list.length) return <p className="mt-[80px] pb-[200px] text-center text-[13px] font-medium uppercase leading-[13px] tracking-label">No products found, please add some products</p>;
  return <div className="-mx-sp-16 mt-sp-32"><ProductGrid products={list} /></div>;
}
