import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/small";

export function PageTitle({ children, sub, size = 28 }: { children: string; sub?: string; size?: 28 | 30 }) {
  return (
    <div className={`px-sp-16 text-center ${size === 30 ? "pb-[32px] pt-[56px]" : "pb-[36px] pt-[56px]"}`}>
      <h1 className={`font-normal uppercase text-brand ${size === 30 ? "text-[24px] leading-[28px] tracking-[3px] md:text-[30px] md:leading-[30px] md:tracking-[4px]" : "text-[22px] leading-[26px] tracking-[3px] md:text-[28px] md:leading-[28px] md:tracking-[5px]"}`}>{children}</h1>
      {sub && <p className="mx-auto mt-sp-10 text-[11px] text-ink-2">{sub}</p>}
    </div>
  );
}

export function PlainBanner({ image }: { image: string }) {
  return <div className="relative h-[300px] md:h-[420px] lg:h-[540px]"><Image src={image} alt="" fill priority sizes="100vw" className="object-cover" /></div>;
}

export function Banner({ image, title, alt = "" }: { image: string; title: string; alt?: string }) {
  return (
    <div className="relative h-[300px] md:h-[420px] lg:h-[520px]">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 flex items-center justify-center bg-black/30"><h1 className="px-margin text-center text-h1 font-normal uppercase tracking-heading text-on-dark">{title}</h1></div>
    </div>
  );
}

export function HouseTabs({ current }: { current: string }) {
  const tabs = [["about-the-house", "About the House"], ["our-founder", "Our Founder"], ["our-philosophy", "Our Philosophy"], ["our-timeline", "Our Timeline"], ["recognition", "Recognition"]];
  return (
    <nav aria-label="About" className="border-b border-line">
      <ul className="mx-auto flex flex-wrap justify-center gap-x-sp-20 px-margin md:gap-x-sp-32 lg:gap-x-[40px]">
        {tabs.map(([s, l]) => <li key={s}><Link href={`/pages/${s}`} aria-current={current === s ? "page" : undefined} className={`flex min-h-touch items-center border-b text-[11px] font-semibold uppercase tracking-label ${current === s ? "border-line-strong text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>{l}</Link></li>)}
      </ul>
    </nav>
  );
}

export function Crumbs({ label }: { label: string }) {
  return <div className="px-margin pt-sp-20"><Breadcrumb items={[{ label: "Home", href: "/" }, { label }]} /></div>;
}

export function CardGrid({ items, cta }: { items: { title: string; text?: string; image: string; meta?: string; href?: string }[]; cta: string }) {
  return (
    <ul className="grid gap-x-[8px] gap-y-[36px] px-sp-16 pb-[80px] md:grid-cols-2">
      {items.map((c) => (
        <li key={c.title} className="flex flex-col gap-[12px]">
          <div className="relative aspect-[700/430] overflow-hidden bg-surface-muted"><Image src={c.image} alt="" fill sizes="(min-width:834px) 50vw, 100vw" className="object-cover" /></div>
          {c.meta && <p className="text-[11px] uppercase tracking-button text-ink-2">{c.meta}</p>}
          <h2 className="text-[13px] leading-[16px] tracking-[2px] text-brand">{c.title}</h2>
          {c.text && <p className="text-[10px] leading-[14px] text-ink-2">{c.text}</p>}
          <Link href={c.href ?? "/pages/contact"} className="relative w-fit text-[9px] uppercase tracking-label underline underline-offset-4 after:absolute after:-inset-y-sp-16 after:inset-x-0 hover:opacity-70">{cta}<span className="sr-only"> about {c.title}</span></Link>
        </li>
      ))}
    </ul>
  );
}
