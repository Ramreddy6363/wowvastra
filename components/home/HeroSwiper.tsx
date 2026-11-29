"use client";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { useRef, useState } from "react";
import "swiper/css";
import { heroSlides } from "@/content/home";
import { heroPreset } from "@/lib/sliderPresets";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/** Pattern: Swiper slide + CSS entrance keyed to .swiper-slide-active, so every slide change replays fadeInUp. */
export default function HeroSwiper() {
  const reduced = usePrefersReducedMotion();
  const sw = useRef<SwiperType | null>(null);
  const [i, setI] = useState(0);
  const [moved, setMoved] = useState(false);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  const autoplay = !reduced;
  const stopped = paused || reduced;

  const toggle = () => { const s = sw.current; if (!s?.autoplay) return; if (paused) s.autoplay.start(); else s.autoplay.stop(); setPaused(!paused); };

  return (
    <section aria-roledescription="carousel" aria-label="Featured collections" data-moved={moved} className="hero-swiper relative h-hero overflow-hidden bg-surface-inverse text-on-dark"
      onFocusCapture={() => { if (!paused) sw.current?.autoplay?.pause(); }} onBlurCapture={() => { if (!paused && autoplay) sw.current?.autoplay?.resume(); }}>
      <Swiper
        className="size-full" modules={[Autoplay, A11y, Keyboard]} effect="slide" slidesPerView={heroPreset.slidesPerView} spaceBetween={heroPreset.spaceBetween} loop={heroPreset.loop}
        speed={reduced ? 0 : heroPreset.speed}
        autoplay={autoplay ? { delay: heroPreset.delay, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        keyboard={{ enabled: true, onlyInViewport: true }} a11y={{ slideLabelMessage: "Slide {{index}} of {{slidesLength}}" }}
        onSwiper={(s) => { sw.current = s; }} onSlideChange={(s) => { setI(s.realIndex); setMoved(true); }}
      >
        {heroSlides.map((s, k) => (
          <SwiperSlide key={s.title}>
            {({ isActive }) => (
              <>
                <Image src={s.image} alt="" fill sizes="100vw" priority={k === 0} fetchPriority={k === 0 ? "high" : "auto"} loading={k < 2 ? undefined : "eager"} quality={70} style={{ objectPosition: s.pos }} className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 via-45% to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-end gap-sp-20 px-margin pb-[120px] text-center lg:items-start lg:gap-[34px] lg:pb-[196px] lg:pl-[60%] lg:pr-sp-32 lg:text-left">
                  {isActive ? <h1 className="hero-line text-[28px] font-normal uppercase leading-tight tracking-heading [text-shadow:0_1px_14px_rgba(0,0,0,0.45)] md:text-[36px] lg:text-[46px] lg:tracking-[5px]">{s.title}</h1> : <p className="hero-line text-[28px] uppercase tracking-heading [text-shadow:0_1px_14px_rgba(0,0,0,0.45)] md:text-[36px] lg:text-[46px]">{s.title}</p>}
                  <Link href="/collections/lehengas" tabIndex={isActive ? 0 : -1} className="hero-line hero-line-2 inline-flex h-control items-center bg-surface-muted px-sp-32 text-xs font-medium uppercase tracking-button text-ink transition-colors hover:bg-surface-strong lg:h-[44px] lg:px-[28px]">Shop now</Link>
                </div>
              </>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <button type="button" aria-label="Previous slide" onClick={() => sw.current?.slidePrev()} className="absolute left-sp-10 top-1/2 z-10 inline-flex size-touch -translate-y-1/2 items-center justify-center rounded-pill transition-colors hover:bg-white/20 max-md:hidden"><ChevronLeft aria-hidden /></button>
      <button type="button" aria-label="Next slide" onClick={() => sw.current?.slideNext()} className="absolute right-sp-10 top-1/2 z-10 inline-flex size-touch -translate-y-1/2 items-center justify-center rounded-pill transition-colors hover:bg-white/20 max-md:hidden"><ChevronRight aria-hidden /></button>
      <div className="absolute inset-x-0 bottom-sp-16 z-10 flex items-center justify-center gap-sp-5 lg:bottom-[30px] lg:justify-end lg:pr-[78px]">
        {!reduced && <button type="button" aria-label={stopped ? "Play slideshow" : "Pause slideshow"} onClick={toggle} className="sr-only focus:not-sr-only focus:inline-flex focus:size-touch focus:items-center focus:justify-center focus:rounded-pill focus:bg-black/40">{stopped ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}</button>}
        <div className="flex">
          {heroSlides.map((s, k) => <button key={s.title} type="button" aria-label={`Go to slide ${k + 1}`} aria-current={k === i} onClick={() => sw.current?.slideToLoop(k)} className="slider-dot" />)}
        </div>
      </div>
      <p className="sr-only" aria-live={stopped ? "polite" : "off"}>{`Slide ${i + 1} of ${n}: ${heroSlides[i].title}`}</p>
    </section>
  );
}
