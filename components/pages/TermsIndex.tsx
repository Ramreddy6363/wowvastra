"use client";
import { useEffect, useState } from "react";

export function TermsIndex({ items }: { items: { id: string; number: string; title: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(v.target.id); }, { rootMargin: "-20% 0px -70% 0px" });
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="hidden lg:block"><div className="sticky top-sp-32">
      <p className="mb-sp-16 text-xs uppercase tracking-label text-ink-2">On this page</p>
      <ul className="flex flex-col">{items.map((i) => (
        <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined} className={`flex min-h-touch items-center gap-sp-10 border-l-2 pl-sp-16 text-sm uppercase tracking-label ${active === i.id ? "border-gold text-ink" : "border-line text-ink-2 hover:text-ink"}`}><span className="text-accent" aria-hidden>{i.number}</span>{i.title}</a></li>
      ))}</ul></div></nav>
  );
}
