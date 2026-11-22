import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSwiper } from 'swiper/react'

export function Arrows({ light = true, inset = 'inset-x-0' }: { light?: boolean; inset?: string }) {
  const s = useSwiper()
  const cls = `absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center hover:opacity-70 ${light ? 'text-white' : 'text-[var(--mm-brown)]'}`
  return (
    <div className={`pointer-events-none absolute ${inset} top-0 h-full`}>
      <button aria-label="Previous slide" onClick={() => s.slidePrev()} className={`pointer-events-auto left-1 ${cls}`}><ChevronLeft size={22} strokeWidth={1.5} /></button>
      <button aria-label="Next slide" onClick={() => s.slideNext()} className={`pointer-events-auto right-1 ${cls}`}><ChevronRight size={22} strokeWidth={1.5} /></button>
    </div>
  )
}

export function ArrowsBelow() {
  const s = useSwiper()
  const cls = 'flex size-11 items-center justify-center text-[var(--mm-brown)] hover:opacity-70'
  return (
    <div className="mt-24 flex items-center justify-center max-lg:mt-12">
      <button aria-label="Previous slide" onClick={() => s.slidePrev()} className={cls}><ChevronLeft size={20} strokeWidth={1.5} /></button>
      <button aria-label="Next slide" onClick={() => s.slideNext()} className={cls}><ChevronRight size={20} strokeWidth={1.5} /></button>
    </div>
  )
}

// Plays only on screen and never when the visitor prefers reduced motion; optional pause button like the reference.
export function SlideVideo({ src, poster, className = '', controls }: { src: string; poster: string; className?: string; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [vis, setVis] = useState(false)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (vis && !paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
    else v.pause()
  }, [vis, paused])
  return (
    <>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" className={className} />
      {controls && (
        <button aria-label={paused ? 'Play video' : 'Pause video'} onClick={() => setPaused(!paused)} className="absolute bottom-5 right-14 z-10 flex size-9 items-center justify-center text-white hover:opacity-70">
          {paused ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 4l14 8-14 8z" /></svg> : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 4v16M16 4v16" /></svg>}
        </button>
      )}
    </>
  )
}

export function Section({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  return <section id={id} className={className}>{children}</section>
}
