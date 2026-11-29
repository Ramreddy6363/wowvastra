import type { Metadata } from "next";
import { WishlistView } from "@/components/shop/WishlistView";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };
export default function WishlistPage() {
  return (<div className="px-sp-16 pt-[48px]"><h1 className="text-center text-[22px] font-normal uppercase leading-[28px] tracking-[3px] md:text-[28px] md:tracking-[5px] text-brand">Wishlist</h1><WishlistView /></div>);
}
