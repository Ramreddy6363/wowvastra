"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { heroSlides } from "@/content/home";

/** Server-rendered first slide: it is the LCP element and also the fallback while the Swiper chunk loads. */
function HeroStatic() {
  const s = heroSlides[0];
  return (
    <section aria-label="Featured collections" className="hero-swiper relative h-hero overflow-hidden bg-surface-inverse text-on-dark">
      <Image src={s.image} alt="" fill sizes="100vw" priority fetchPriority="high" style={{ objectPosition: s.pos }} className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 via-45% to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-end gap-sp-20 px-margin pb-[120px] text-center lg:items-start lg:gap-[34px] lg:pb-[196px] lg:pl-[60%] lg:pr-sp-32 lg:text-left">
        <h1 className="text-[28px] font-normal uppercase leading-tight tracking-heading [text-shadow:0_1px_14px_rgba(0,0,0,0.45)] md:text-[36px] lg:text-[46px] lg:tracking-[5px]">{s.title}</h1>
        <Link href="/collections/lehengas" className="inline-flex h-control items-center bg-surface-muted px-sp-32 text-xs font-medium uppercase tracking-button text-ink transition-colors hover:bg-surface-strong lg:h-[44px] lg:px-[28px]">Shop now</Link>
      </div>
    </section>
  );
}

const HeroSwiper = dynamic(() => import("./HeroSwiper"), { ssr: false, loading: () => <HeroStatic /> });

export function HeroSlider() {
  return <HeroSwiper />;
}
