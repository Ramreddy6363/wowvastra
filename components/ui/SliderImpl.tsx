"use client";
import { A11y, Autoplay, FreeMode, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import "swiper/css";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import type { Preset } from "@/lib/sliderPresets";

export type SlideRender = ReactNode | ((active: boolean) => ReactNode);
export type SliderProps = {
  label: string;
  preset: Preset;
  items: SlideRender[];
  arrows?: boolean;
  dots?: boolean;
  /** Show the play/pause control (always shown for autoplaying sliders unless false). */
  pauseControl?: boolean;
  slideClassName?: string;
  className?: string;
  arrowsClassName?: string;
  dotsClassName?: string;
  pauseClassName?: string;
  activeIndex?: number;
  onIndexChange?: (index: number) => void;
  swiperClassName?: string;
  onReady?: () => void;
  /** Width classes for the pre-hydration static row so tiles never collapse before Swiper takes over. */
  fallbackSlideClassName?: string;
};

export default function SliderImpl({ label, preset, items, arrows, dots, pauseControl = true, slideClassName = "", className = "", arrowsClassName = "mt-sp-16 flex justify-center gap-sp-10", dotsClassName = "mt-sp-16 flex justify-center", pauseClassName = "mt-sp-16 flex justify-center", activeIndex, onIndexChange, swiperClassName = "", onReady }: SliderProps) {
  const reduced = usePrefersReducedMotion();
  const sw = useRef<SwiperType | null>(null);
  const [real, setReal] = useState(0);
  const [edges, setEdges] = useState({ begin: true, end: false });
  const [manualPause, setManualPause] = useState(false);
  const autoplay = !!preset.delay && !reduced;
  const manual = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => { manual.current = manualPause; }, [manualPause]);

  useEffect(() => {
    const s = sw.current;
    if (!s || activeIndex === undefined || activeIndex < 0 || s.realIndex === activeIndex) return;
    if (preset.loop) s.slideToLoop(activeIndex); else s.slideTo(activeIndex);
  }, [activeIndex, preset.loop]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const s = sw.current;
    if (!s?.autoplay) return;
    if (!autoplay || manualPause || !onScreen) s.autoplay.stop(); else s.autoplay.start();
  }, [autoplay, manualPause, onScreen]);

  const bps = preset.breakpoints ?? {};

  return (
    <div ref={root} role="region" aria-roledescription="carousel" aria-label={label} className={className}
      onFocusCapture={() => { if (!manual.current) sw.current?.autoplay?.pause(); }}
      onBlurCapture={() => { if (!manual.current && autoplay) sw.current?.autoplay?.resume(); }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y, Keyboard, FreeMode]}
        className={swiperClassName}
        effect="slide"
        speed={reduced ? 0 : preset.speed}
        loop={preset.loop}
        centeredSlides={preset.centeredSlides}
        slidesPerView={preset.slidesPerView}
        spaceBetween={preset.spaceBetween}
        breakpoints={bps}
        autoplay={autoplay ? { delay: preset.delay, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ slideLabelMessage: "Slide {{index}} of {{slidesLength}}", containerMessage: undefined, enabled: true }}
        onSwiper={(s) => { sw.current = s; onReady?.(); }}
        onSlideChange={(s) => { setReal(s.realIndex); setEdges({ begin: s.isBeginning, end: s.isEnd }); onIndexChange?.(s.realIndex); }}
      >
        {items.map((it, i) => (
          <SwiperSlide key={i} className={slideClassName}>
            {({ isActive }) => <>{typeof it === "function" ? it(isActive) : it}</>}
          </SwiperSlide>
        ))}
      </Swiper>
      {(arrows || (autoplay && pauseControl)) && arrows && (
        <div className={arrowsClassName}>
          <button type="button" aria-label="Previous slide" disabled={!preset.loop && edges.begin} onClick={() => sw.current?.slidePrev()} className="inline-flex size-touch items-center justify-center rounded-pill transition-colors hover:bg-hover disabled:invisible"><ChevronLeft aria-hidden /></button>
          <button type="button" aria-label="Next slide" disabled={!preset.loop && edges.end} onClick={() => sw.current?.slideNext()} className="inline-flex size-touch items-center justify-center rounded-pill transition-colors hover:bg-hover disabled:invisible"><ChevronRight aria-hidden /></button>
        </div>
      )}
      {dots && (
        <div className={dotsClassName}>
          {items.map((_, i) => (
            <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={real === i} onClick={() => (preset.loop ? sw.current?.slideToLoop(i) : sw.current?.slideTo(i))} className="slider-dot" />
          ))}
        </div>
      )}
      {preset.delay && pauseControl && !reduced && (
        <div className={`sr-only focus-within:not-sr-only ${pauseClassName}`}>
          <button type="button" aria-label={manualPause ? "Play carousel" : "Pause carousel"} onClick={() => setManualPause((p) => !p)} className="inline-flex size-touch items-center justify-center rounded-pill transition-colors hover:bg-hover">
            {manualPause ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{`Slide ${real + 1} of ${items.length}`}</p>
    </div>
  );
}
