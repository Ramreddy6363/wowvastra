"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SliderProps } from "./SliderImpl";

const SliderImpl = dynamic(() => import("./SliderImpl"), { ssr: false });

/**
 * Pattern: lazy island with a cross-fade hand-off. Swiper is dynamic-imported when the section nears the viewport
 * (rootMargin 800px, well before it is seen). Until Swiper reports ready, a static server-rendered row of the same slides
 * holds the space; the two sit in one grid cell and cross-fade so the cards never jump when the carousel takes over.
 */
export function Slider(props: SliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inited, setInited] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || ready) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setReady(true); }, { rootMargin: "800px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);
  return (
    <div ref={ref} className={props.className}>
      <div className="grid h-full grid-cols-[minmax(0,1fr)]">
        <div aria-hidden={inited} className={`col-start-1 row-start-1 h-full min-w-0 overflow-hidden transition-opacity duration-300 ${inited ? "pointer-events-none opacity-0" : "opacity-100"}`}>
          <div className={`flex h-full ${props.swiperClassName ?? ""}`}>{props.items.map((it, i) => <div key={i} className={`shrink-0 grow-0 ${props.fallbackSlideClassName ?? props.slideClassName ?? ""}`}>{typeof it === "function" ? it(false) : it}</div>)}</div>
        </div>
        {ready && (
          <div className={`col-start-1 row-start-1 h-full min-w-0 transition-opacity duration-300 ${inited ? "opacity-100" : "opacity-0"}`}>
            <SliderImpl {...props} className="h-full" onReady={() => setInited(true)} />
          </div>
        )}
      </div>
    </div>
  );
}
