"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, MessageCircle, Search, ShoppingBag, User, X, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { nav, popularSearches, tabs } from "@/content/nav";
import { Chip, IconButton } from "@/components/ui/small";
import { useExitTransition } from "@/lib/useExitTransition";
import { motion } from "@/lib/motion-config";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const overlay = pathname === "/";
  const [mega, setMega] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<string>(tabs[0]);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const { mounted: drawerMounted, closing: drawerClosing } = useExitTransition(drawer);
  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const lastY = useRef(0);
  const openMega = (label: string) => { if (intent.current) clearTimeout(intent.current); intent.current = setTimeout(() => setMega(label), 120); };
  const cancelMega = () => { if (intent.current) clearTimeout(intent.current); };
  useEffect(() => () => cancelMega(), []);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 160);
        if (motion.stickyHeaderCollapse) setCollapsed(y > 80 && y > lastY.current);
        lastY.current = y;
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const drawerRef = useRef<HTMLDivElement>(null);
  const searchBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) { setLastPath(pathname); setMega(null); setDrawer(false); setSearch(false); }

  const closeMega = useCallback(() => { setMega((m) => { if (m) triggers.current[m]?.focus(); return null; }); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (drawer) { setDrawer(false); menuBtn.current?.focus(); }
      else if (search) { setSearch(false); searchBtn.current?.focus(); }
      else closeMega();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawer, search, closeMega]);

  useEffect(() => {
    if (!drawer) return;
    document.body.style.overflow = "hidden";
    const root = drawerRef.current;
    const focusables = () => root ? Array.from(root.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")) : [];
    focusables()[0]?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", trap); };
  }, [drawer]);

  const submit = (e: React.FormEvent) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`); };
  const onHero = overlay && !scrolled;
  const txt = onHero ? "lg:text-on-dark" : "";
  const bar = overlay ? `lg:fixed lg:inset-x-0 lg:top-0 ${onHero ? "lg:border-transparent lg:bg-transparent" : "lg:border-line"}` : "lg:border-line";
  const iconCls = "inline-flex size-touch items-center justify-center rounded-pill transition-opacity hover:opacity-70 max-lg:size-touch lg:-my-sp-10 lg:w-touch";

  const icons = (
    <>
      <button ref={searchBtn} type="button" aria-label="Search" aria-expanded={search} onClick={() => setSearch((s) => !s)} className={iconCls}><Search aria-hidden className="size-[22px]" strokeWidth={1.5} /></button>
      <Link href="/pages/wishlist" aria-label="Wishlist" className={`${iconCls} max-md:hidden`}><Heart aria-hidden className="size-[22px]" strokeWidth={1.5} /></Link>
      <Link href="/cart" aria-label="Bag" className={iconCls}><ShoppingBag aria-hidden className="size-[22px]" strokeWidth={1.5} /></Link>
      <Link href="/account/login" aria-label="Account" className={`${iconCls} max-lg:hidden`}><User aria-hidden className="size-[22px]" strokeWidth={1.5} /></Link>
      <a href="https://wa.me/910000000000" aria-label="WhatsApp" className={iconCls}><MessageCircle aria-hidden className="size-[22px]" strokeWidth={1.5} /></a>
    </>
  );

  const tabList = (cls: string) => (
    <ul className={cls}>
      {tabs.map((t) => (
        <li key={t} className="min-w-0 flex-1 lg:flex-none">
          <button type="button" aria-pressed={tab === t} onClick={() => setTab(t)}
            className={`relative h-[30px] w-full whitespace-nowrap px-sp-2 text-[12px] uppercase tracking-[1px] md:tracking-button transition-colors after:absolute after:-inset-y-sp-8 after:inset-x-0 md:min-h-touch md:px-sp-18 md:text-sm lg:h-[29px] lg:min-h-0 lg:w-auto lg:px-sp-16 lg:leading-[13px] lg:tracking-button ${tab === t ? `bg-chip text-ink ${onHero ? "lg:bg-white/20 lg:text-on-dark" : ""}` : `text-ink-2 hover:text-ink ${onHero ? "lg:text-on-dark/80" : ""}`}`}>{t}</button>
        </li>
      ))}
    </ul>
  );

  return (
    <header data-collapsed={collapsed} className={`sticky top-0 z-40 border-b border-line bg-surface transition-transform duration-300 ease-in-out [--collapse:30px] lg:[--collapse:100px] data-[collapsed=true]:-translate-y-[var(--collapse)] ${bar} ${txt}`} onMouseLeave={() => { cancelMega(); setMega(null); }}>
      <div className={`hidden grid-cols-3 pt-sp-20 lg:grid ${overlay ? "h-[114px] px-sp-16" : "h-[100px] px-sp-24"}`}>
        {tabList(overlay ? "flex h-[31px]" : "mt-sp-26 flex h-[29px]")}
        <Link href="/" aria-label="Wow Vastra home" className={`justify-self-center ${overlay ? "-mt-[14px]" : ""}`}><Image src="/images/logo.png" alt="Wow Vastra" width={100} height={100} priority className={`object-contain ${overlay ? "size-[110px]" : "size-[100px]"}`} /></Link>
        <div className={`flex h-[22px] items-center justify-end gap-sp-2 ${overlay ? "mt-[6px]" : "mt-[29px]"}`}>{icons}</div>
      </div>
      <nav aria-label="Main" className={`hidden lg:block ${overlay ? "pb-[33px]" : "pb-[16px] pt-[10px]"}`}>
        <ul className="flex h-[13px] items-center justify-center gap-sp-36">
          {nav.map((n) => (
            <li key={n.label} className="relative">
              {n.mega ? (
                <button ref={(el) => { triggers.current[n.label] = el; }} type="button" aria-expanded={mega === n.label} aria-haspopup="true" onMouseEnter={() => openMega(n.label)} onClick={() => setMega(mega === n.label ? null : n.label)}
                  className="relative text-sm uppercase leading-[13px] tracking-button after:absolute after:-inset-y-sp-8 after:inset-x-0 hover:opacity-70">{n.label}</button>
              ) : (
                <Link href={n.href} onMouseEnter={() => { cancelMega(); setMega(null); }} className={`relative text-sm uppercase leading-[13px] tracking-button after:absolute after:-inset-y-sp-8 after:inset-x-0 hover:opacity-70 ${n.accent ? (onHero ? "text-gold-label" : "text-accent") : ""}`}>{n.label}</Link>
              )}
            </li>
          ))}
        </ul>
        {mega && (() => { const m = nav.find((n) => n.label === mega)?.mega; if (!m) return null; return (
          <div role="region" aria-label={`${mega} menu`} className="absolute inset-x-0 top-full z-50 animate-menu-open border-t border-line bg-surface text-ink shadow-sm">
            <div className="mx-auto grid max-w-[1440px] grid-cols-4 gap-sp-32 px-margin py-sp-32">
              {([["Collections", m.collections], ["Occasions", m.occasions], ["Categories", m.categories]] as const).map(([h, items]) => (
                <div key={h}><h3 className="mb-sp-16 text-sm font-semibold uppercase tracking-label">{h}</h3>
                  <ul className="flex flex-col gap-sp-10">{items.map((i) => <li key={i}><Link href="/collections/lehengas" className="text-md text-ink-2 hover:text-ink hover:underline">{i}</Link></li>)}</ul></div>
              ))}
              <Link href={m.promo.href} className="group relative block aspect-[4/3] overflow-hidden rounded-md">
                <Image src={m.promo.image} alt="" fill sizes="25vw" className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-[1.03] motion-reduce:transform-none" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-overlay to-transparent p-sp-16 text-sm uppercase tracking-label text-on-dark">{m.promo.title}</span>
              </Link>
            </div>
          </div>); })()}
      </nav>

      <div className="lg:hidden">
        {tabList("flex border-b border-line px-[15px] md:px-0")}
        <div className="flex h-[96px] items-center justify-between px-margin md:h-[104px]">
          <button ref={menuBtn} type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)} className={iconCls}><Menu aria-hidden className="size-6" strokeWidth={1.5} /></button>
          <Link href="/" aria-label="Wow Vastra home" className="absolute left-1/2 -translate-x-1/2"><Image src="/images/logo.png" alt="Wow Vastra" width={96} height={96} priority className="size-[84px] origin-center scale-[1.3] object-contain md:size-[96px]" /></Link>
          <div className="flex items-center">{icons}</div>
        </div>
      </div>

      {search && (
        <div role="search" className={`absolute inset-x-0 top-full z-50 border-t border-line bg-surface px-margin py-sp-32 text-ink ${motion.searchPanelDrop ? "animate-panel-drop" : "animate-fade-in"}`}>
          <form onSubmit={submit} className="mx-auto flex max-w-[760px] items-center gap-sp-10 border-b border-line-strong">
            <label htmlFor="site-search" className="sr-only">Search</label>
            <input id="site-search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lehengas, sarees, sherwani sets" className="h-control flex-1 bg-transparent text-lg outline-offset-4" />
            <IconButton label="Search" type="submit"><Search aria-hidden className="size-5" /></IconButton>
            <IconButton label="Close search" onClick={() => { setSearch(false); searchBtn.current?.focus(); }}><X aria-hidden className="size-5" /></IconButton>
          </form>
          <div className="mx-auto mt-sp-20 flex max-w-[760px] flex-wrap items-center gap-sp-10"><span className="text-sm text-ink-2">Popular searches</span>
            {popularSearches.map((p) => <Chip key={p} onClick={() => router.push(`/search?q=${encodeURIComponent(p)}`)}>{p}</Chip>)}</div>
        </div>
      )}

      {drawerMounted && createPortal(
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" tabIndex={-1} onClick={() => { setDrawer(false); menuBtn.current?.focus(); }} className={`absolute inset-0 bg-overlay ${drawerClosing ? "animate-fade-out" : "animate-fade-in"}`} />
          <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu" className={`relative flex h-full w-[min(86vw,420px)] flex-col overflow-y-auto bg-surface text-ink ${drawerClosing ? "animate-drawer-out" : "animate-drawer-in"}`}>
            <div className="flex h-[72px] items-center justify-between px-margin">
              <IconButton label="Close menu" onClick={() => { setDrawer(false); menuBtn.current?.focus(); }}><X aria-hidden className="size-6" /></IconButton>
              <Image src="/images/logo.png" alt="" width={96} height={96} className="size-[84px] scale-[1.3] object-contain" />
              <span className="size-touch" />
            </div>
            <ul className="px-margin">
              {nav.map((n) => (
                <li key={n.label} className="border-b border-line">
                  {n.mega ? (
                    <>
                      <button type="button" aria-expanded={openItem === n.label} onClick={() => setOpenItem(openItem === n.label ? null : n.label)} className="flex min-h-14 w-full items-center justify-between text-md uppercase tracking-label">{n.label}<ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${openItem === n.label ? "rotate-180" : ""}`} /></button>
                      <div inert={openItem !== n.label} className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openItem === n.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <ul className="flex min-h-0 flex-col gap-sp-10 overflow-hidden pl-sp-16">{[...n.mega.categories, ...n.mega.collections].map((i) => <li key={i}><Link href={n.href} className="flex min-h-touch items-center text-md text-ink-2">{i}</Link></li>)}</ul>
                      </div>
                    </>
                  ) : <Link href={n.href} className={`flex min-h-14 items-center text-md uppercase tracking-label ${n.accent ? "text-accent" : ""}`}>{n.label}</Link>}
                </li>
              ))}
            </ul>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
