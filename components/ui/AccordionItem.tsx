"use client";
import { AlertCircle, ChevronDown, Loader2 } from "lucide-react";
import { useId, type ReactNode } from "react";

export function AccordionItem({ title, open, onToggle, children, loading, error, onRetry, variant = "line" }: { title: string; open: boolean; onToggle: () => void; children: ReactNode; loading?: boolean; error?: string; onRetry?: () => void; variant?: "line" | "panel" }) {
  const id = useId();
  return (
    <div className={variant === "panel" ? `rounded-md px-[30px] transition-colors ${open ? "bg-[#f1e9df]" : ""}` : "border-b border-line"}>
      <h3>
        <button type="button" id={`${id}-h`} aria-expanded={open} aria-controls={`${id}-p`} onClick={onToggle}
          className={`flex min-h-touch w-full items-center justify-between gap-sp-16 text-left hover:opacity-70 disabled:cursor-not-allowed ${variant === "panel" ? "py-[28px] text-[18px] leading-[18px]" : "py-sp-20 text-xl"}`}>
          {title}
          <ChevronDown aria-hidden className={`size-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-h`} inert={!open} className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0 overflow-hidden">
          <div key={String(open)} className={`text-md text-brand ${open ? "animate-slide-up" : ""} ${open && variant === "panel" ? "border-t border-line pb-[26px] pt-[16px]" : "pb-sp-20"}`}>
            {loading ? <p role="status" className="flex items-center gap-sp-10"><Loader2 aria-hidden className="size-4 animate-spin-slow" />Loading</p>
              : error ? <p role="alert" className="flex items-center gap-sp-10 text-danger"><AlertCircle aria-hidden className="size-4" />{error}{onRetry && <button type="button" onClick={onRetry} className="inline-flex min-h-touch items-center underline">Try again</button>}</p>
              : children}
          </div>
        </div>
      </div>
    </div>
  );
}
