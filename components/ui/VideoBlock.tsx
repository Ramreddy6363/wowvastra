"use client";
import { AlertCircle, Loader2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { motion } from "@/lib/motion-config";

type Props = { src: string; poster: string; label: string; className?: string; controls?: boolean; controlsClass?: string; rounded?: string; progress?: boolean; active?: boolean };

/**
 * Pattern: visibility-gated media. Source loads when the block nears the viewport; playback runs only while it is
 * >= 50% visible, its slide is active and the tab is shown, so off-screen video never decodes.
 */
export function VideoBlock({ src, poster, label, className = "", controls = true, controlsClass = "bottom-sp-16 right-sp-16", rounded = "", progress, active = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [shown, setShown] = useState(false);
  const reduced = usePrefersReducedMotion();
  const [half, setHalf] = useState(false);
  const [load, setLoad] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) setLoad(true); }, { rootMargin: "200px" });
    const vis = new IntersectionObserver(([e]) => setHalf(e.isIntersecting), { threshold: 0.5 });
    near.observe(el); vis.observe(el);
    return () => { near.disconnect(); vis.disconnect(); };
  }, []);

  useEffect(() => {
    const on = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !load || error) return;
    if (half && active && !tabHidden && !reduced) v.play().catch(() => setPlaying(false));
    else v.pause();
  }, [half, active, tabHidden, reduced, load, error]);

  const toggle = useCallback(() => { const v = ref.current; if (!v) return; setLoad(true); if (v.paused) void v.play(); else v.pause(); }, []);

  return (
    <div ref={wrap} className={`group/video overflow-hidden bg-surface-inverse ${className.includes("absolute") ? "" : "relative"} ${rounded} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" className="absolute inset-0 size-full object-cover" />
      {load && !error && (
        <video ref={ref} className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`} muted={muted} loop playsInline preload="none" poster={poster} aria-label={label}
          onTimeUpdate={(e) => setPct(e.currentTarget.duration ? (e.currentTarget.currentTime / e.currentTarget.duration) * 100 : 0)}
          onPlaying={() => setShown(true)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onCanPlay={() => setLoading(false)} onError={() => setError(true)}>
          <source src={src} type="video/mp4" />
        </video>
      )}
      {load && loading && !error && !reduced && (
        <div role="status" aria-label="Loading video" className={`absolute inset-0 flex items-center justify-center ${motion.skeletonPulse ? "animate-skeleton" : ""}`}>
          <Loader2 aria-hidden className="size-6 animate-spin-slow text-on-dark" />
        </div>
      )}
      {error && (
        <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-sp-10 bg-overlay text-on-dark">
          <AlertCircle aria-hidden /><span className="text-sm">Video unavailable</span>
          <button type="button" onClick={() => { setError(false); setLoading(true); }} className="inline-flex min-h-touch items-center text-xs uppercase tracking-label underline">Try again</button>
        </div>
      )}
      {reduced && !error && (
        <>
          <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className="absolute left-1/2 top-1/2 z-10 inline-flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-pill bg-black/60 text-on-dark transition-colors hover:bg-black/80">{playing ? <Pause aria-hidden /> : <Play aria-hidden />}</button>
          <span className="absolute left-sp-16 top-sp-16 bg-overlay px-sp-10 text-xs text-on-dark">Autoplay paused</span>
        </>
      )}
      {progress && <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-white/30"><div className="h-full bg-on-dark" style={{ width: `${pct}%` }} /></div>}
      {controls && !error && !reduced && (
        <div className={`absolute z-10 flex gap-sp-5 text-on-dark opacity-0 transition-opacity focus-within:opacity-100 group-hover/video:opacity-100 max-md:opacity-90 ${controlsClass}`}>
          <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className="inline-flex size-touch items-center justify-center rounded-pill transition-colors hover:bg-white/20 active:duration-100">
            {playing ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5" />}
          </button>
          <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute video" : "Mute video"} aria-pressed={muted} className="inline-flex size-touch items-center justify-center rounded-pill transition-colors hover:bg-white/20 active:duration-100">
            {muted ? <VolumeX aria-hidden className="size-5" /> : <Volume2 aria-hidden className="size-5" />}
          </button>
        </div>
      )}
    </div>
  );
}
