"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "@/lib/motion-config";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Pattern: one-shot reveal. Fades in and rises 20px once the block is >= 15% visible; stagger per sibling is capped
 * at six. Content already visible on first paint is shown immediately, so LCP is never delayed. Flagged addition.
 */
export function Reveal({ children, className = "", index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState<"ssr" | "hidden" | "in">("ssr");
  useEffect(() => {
    const el = ref.current;
    if (!el || !motion.scrollReveal || reduced) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    setState("hidden");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState("in"); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);
  const off = !motion.scrollReveal || reduced;
  return (
    <div ref={ref} className={`${className} ${off ? "" : state === "in" ? "animate-reveal" : state === "hidden" ? "opacity-0" : ""}`} style={state === "in" && !off ? { animationDelay: `${Math.min(index, 5) * 80}ms` } : undefined}>
      {children}
    </div>
  );
}
