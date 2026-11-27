import type { Metadata } from "next";
import { LoginForm } from "@/components/shop/LoginForm";

export const metadata: Metadata = { title: "Login", robots: { index: false } };
export default function LoginPage() {
  return (<div className="pb-[100px] pt-[56px]"><h1 className="mb-[22px] text-center text-[36px] font-normal uppercase leading-[36px] tracking-[3px] text-brand">Login</h1><LoginForm /></div>);
}
