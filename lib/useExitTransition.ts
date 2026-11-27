"use client";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Pattern: deferred unmount. Keeps a panel mounted for `ms` after `open` turns false so its exit animation can finish;
 * the timer is cleared on unmount or reopen, and reduced motion unmounts immediately.
 */
export function useExitTransition(open: boolean, ms = 500) {
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open || !mounted) return;
    const t = setTimeout(() => setMounted(false), reduced ? 0 : ms);
    return () => clearTimeout(t);
  }, [open, mounted, ms, reduced]);
  return { mounted: mounted || open, closing: mounted && !open };
}
