import type { Metadata } from "next";
import { CartView } from "@/components/shop/CartView";
import { CartTicker } from "@/components/shop/CartTicker";

export const metadata: Metadata = { title: "Main cart", robots: { index: false } };
export default function CartPage() {
  return (<div className="px-sp-16 pt-[48px]"><h1 className="text-center text-[22px] font-normal uppercase leading-[28px] tracking-[3px] md:text-[28px] md:tracking-[5px] text-brand">Main cart</h1><CartTicker /><CartView /></div>);
}
