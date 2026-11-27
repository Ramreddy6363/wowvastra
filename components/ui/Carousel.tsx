"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type KeyboardEvent, type ReactNode } from "react";

export function Carousel({ label, children, itemClass = "w-[258px] md:w-[400px]", arrows = true, className = "", trackClass = "" }: { label: string; children: ReactNode[]; itemClass?: string; arrows?: boolean; className?: string; trackClass?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => { const t = track.current; if (t) t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: "smooth" }); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "ArrowRight") { e.preventDefault(); move(1); } if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); } };
  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} className={`relative ${className}`}>
      <ul ref={track} tabIndex={0} onKeyDown={onKey} aria-label={`${label} items`} className={`scrollbar-none flex snap-x snap-mandatory gap-gutter overflow-x-auto scroll-smooth ${trackClass}`}>
        {children.map((c, i) => <li key={i} className={`shrink-0 snap-start ${itemClass}`}>{c}</li>)}
      </ul>
      {arrows && (
        <div className="mt-sp-16 flex justify-center gap-sp-10">
          <button type="button" aria-label="Previous" onClick={() => move(-1)} className="inline-flex size-touch items-center justify-center rounded-pill hover:bg-hover"><ChevronLeft aria-hidden /></button>
          <button type="button" aria-label="Next" onClick={() => move(1)} className="inline-flex size-touch items-center justify-center rounded-pill hover:bg-hover"><ChevronRight aria-hidden /></button>
        </div>
      )}
    </div>
  );
}
