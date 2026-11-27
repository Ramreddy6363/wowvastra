"use client";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/** Pattern: pausable marquee. Scrolls for 10s linear loops, pauses on hover and focus, static text under reduced motion. */
export function CartTicker() {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const msg = "Prices are shown in INR. Taxes and shipping are calculated at checkout.";
  return (
    <div role="region" aria-label="Currency message" tabIndex={0} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      className="mt-sp-20 overflow-hidden bg-surface-muted py-sp-10 text-center text-sm text-brand">
      {reduced ? <p>{msg}</p> : <p className="animate-marquee whitespace-nowrap will-change-transform" style={{ animationPlayState: paused ? "paused" : "running" }}>{msg}</p>}
    </div>
  );
}
