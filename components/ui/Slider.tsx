"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SliderProps } from "./SliderImpl";

const SliderImpl = dynamic(() => import("./SliderImpl"), { ssr: false });

/**
 * Pattern: lazy island. Swiper is dynamic-imported when the section nears the viewport (rootMargin 400px);
 * until then a static, server-rendered row of the same slides keeps layout stable and content crawlable.
 */
export function Slider(props: SliderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || ready) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setReady(true); }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);
  return (
    <div ref={ref} className={props.className}>
      {ready ? (
        <SliderImpl {...props} className="h-full" />
      ) : (
        <div className="h-full overflow-hidden"><div className={`flex h-full ${props.swiperClassName ?? ""}`} aria-hidden>{props.items.map((it, i) => <div key={i} className={`shrink-0 ${props.slideClassName ?? ""}`}>{typeof it === "function" ? it(false) : it}</div>)}</div></div>
      )}
    </div>
  );
}
