import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function Chip({ active, children, className = "", ...rest }: { active?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" aria-pressed={active} {...rest} className={`inline-flex min-h-touch items-center rounded-pill border px-sp-18 text-sm uppercase tracking-label transition-colors active:duration-100 disabled:cursor-not-allowed disabled:bg-off disabled:text-disabled ${active ? "border-line-strong bg-chip" : "border-line-2 bg-surface hover:bg-hover active:bg-pressed"} ${className}`}>{children}</button>;
}

export function IconButton({ label, children, className = "", ...rest }: { label: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" aria-label={label} {...rest} className={`inline-flex size-touch items-center justify-center rounded-pill transition-colors active:duration-100 hover:bg-hover active:bg-pressed disabled:cursor-not-allowed disabled:text-disabled ${className}`}>{children}</button>;
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <Link href={href} className={`text-xs uppercase tracking-label underline underline-offset-4 transition-opacity hover:opacity-70 ${className}`}>{children}</Link>;
}

export function Badge({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return <span className={`inline-block px-sp-10 py-sp-2 text-xs uppercase tracking-label ${tone === "dark" ? "bg-surface-inverse text-on-dark" : "bg-surface text-ink"}`}>{children}</span>;
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-sp-5 text-sm text-ink-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-sp-5">
            {it.href ? <Link href={it.href} className="underline underline-offset-4 hover:text-ink">{it.label}</Link> : <span aria-current="page" className="text-ink">{it.label}</span>}
            {i < items.length - 1 && <ChevronRight aria-hidden className="size-3" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHeading({ number, title, as: As = "h2", subtitle, center }: { number?: string; title: string; as?: "h1" | "h2" | "h3"; subtitle?: string; center?: boolean }) {
  return (
    <div className={`flex flex-col gap-sp-10 ${center ? "items-center text-center" : ""}`}>
      {number && <span className="text-xl text-accent" aria-hidden>{number}</span>}
      <As className="text-h2 font-normal uppercase tracking-heading leading-tight text-brand">{title}</As>
      <span aria-hidden className="h-sp-2 w-14 bg-gold" />
      {subtitle && <p className="max-w-[560px] text-md text-ink-2">{subtitle}</p>}
    </div>
  );
}
