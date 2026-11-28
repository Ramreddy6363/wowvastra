"use client";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaPinterestP, FaYoutube } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { footerColumns } from "@/content/nav";

const schema = z.object({ email: z.string().email("Enter a valid email, for example name@example.com"), terms: z.literal(true, { error: "Accept the terms to subscribe" }) });
type Form = z.infer<typeof schema>;
const socials = [[FaInstagram, "Instagram"], [FaFacebookF, "Facebook"], [FaYoutube, "YouTube"], [FaPinterestP, "Pinterest"]] as const;

export function Footer() {
  const [open, setOpen] = useState<string>("");
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) });
  const onSubmit = async () => { await new Promise((r) => setTimeout(r, 400)); setDone(true); };
  return (
    <footer className="overflow-hidden bg-surface-muted">
      <div className="grid gap-sp-24 px-[15px] pb-[20px] pt-[36px] md:px-sp-24 md:pb-[30px] md:pt-sp-48 lg:min-h-[391px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-sp-24 lg:p-0 lg:px-sp-16 lg:pb-sp-32 lg:pt-[76px] xl:h-[391px] xl:grid-cols-[772px_240px_209px_1fr] xl:gap-0 xl:pb-0">
        <div className="flex flex-col lg:max-w-[420px]">
          <p className="text-[17px] font-medium leading-[31px] text-ink lg:text-md lg:leading-[21px]">Sign up for our newsletter to get exclusive updates and surprise launch events pass.</p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-sp-16 flex flex-col lg:mt-sp-20">
            <div className="flex h-[37px] items-center border-b border-line">
              <label htmlFor="nl-email" className="sr-only">Email</label>
              <input id="nl-email" type="email" autoComplete="email" placeholder="Your email" aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? "nl-err" : undefined} {...register("email")} className="h-full min-w-0 flex-1 bg-transparent px-sp-10 text-sm placeholder:text-ink-2" />
              <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting || undefined} className="relative px-sp-10 text-sm tracking-button text-ink-2 after:absolute after:-inset-y-sp-5 after:inset-x-0 hover:text-ink disabled:cursor-not-allowed">Sign up —</button>
            </div>
            <label className="relative mt-sp-16 flex h-[14px] lg:mt-sp-20 items-center gap-sp-10 text-sm after:absolute after:-inset-y-sp-16 after:left-0 after:w-0"><input type="checkbox" className="size-[14px]" {...register("terms")} /> I agree with <Link href="/pages/terms-and-condition" className="underline">Terms and conditions</Link></label>
            {(errors.email || errors.terms) && <p id="nl-err" role="alert" className="mt-sp-10 text-sm text-danger">{errors.email?.message ?? errors.terms?.message}</p>}
            {done && <p role="status" className="mt-sp-10 text-sm text-ok">Thank you, you are on the list.</p>}
          </form>
          <p className="mt-sp-16 text-sm text-ink-2 lg:mt-sp-20">5 Stores worldwide</p>
          <Link href="/pages/store-location" className="mt-sp-16 text-[15px] leading-[15px] tracking-label hover:opacity-70 lg:mt-sp-20">Find a Store</Link>
          <ul className="mt-sp-16 flex gap-sp-10 text-[#8a8680] lg:mt-sp-20">
            {socials.map(([I, l]) => <li key={l}><a href="#" aria-label={l} className="inline-flex size-touch items-center justify-center hover:text-ink lg:-m-sp-10"><I aria-hidden size={22} /></a></li>)}
          </ul>
        </div>
        {footerColumns.map((c) => (
          <div key={c.title}>
            <h2 className="max-lg:border-b max-lg:border-line">
              <button type="button" aria-expanded={open === c.title} onClick={() => setOpen(open === c.title ? "" : c.title)} className="flex h-[45px] w-full items-center justify-between text-[17px] uppercase tracking-[1px] lg:pointer-events-none lg:h-[17px] lg:min-h-0 lg:leading-[17px]">{c.title}<ChevronDown aria-hidden className={`size-4 transition-transform duration-300 lg:hidden ${open === c.title ? "rotate-180" : ""}`} /></button>
            </h2>
            <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${open === c.title ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} lg:grid-rows-[1fr]`}>
              <ul className={`min-h-0 flex-col gap-sp-20 overflow-hidden pt-sp-16 lg:pt-sp-20 ${open === c.title ? "animate-slide-up" : "max-lg:invisible"} flex`}>
                {c.links.map(([l, h]) => <li key={l} className="max-lg:leading-normal lg:leading-[14px]"><Link href={h} className="relative inline-flex min-h-touch items-center text-md leading-[14px] text-ink-2 transition-colors hover:text-ink hover:underline lg:min-h-0 lg:after:absolute lg:after:-inset-y-sp-10 lg:after:inset-x-0">{l}</Link></li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <div className="mx-sp-16 flex flex-col items-center justify-between gap-sp-16 border-t border-line pb-[30px] pt-[18px] text-sm font-medium text-ink-2 lg:h-[80px] lg:flex-row lg:py-0">
        <span>© 2025 Wow Vastra</span>
        <span>Design partners: Wow Vastra studio</span>
        <button type="button" className="inline-flex min-h-touch items-center gap-sp-10 text-sm"><span aria-hidden className="inline-block h-[18px] w-[26px] bg-gradient-to-b from-[#ff9933] via-white to-[#138808]" />INR<ChevronDown aria-hidden className="size-[14px]" /></button>
      </div>
    </footer>
  );
}
