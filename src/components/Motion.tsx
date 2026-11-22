import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

function useInView<T extends Element>(once = true, margin = '0px 0px -10% 0px') {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); if (once) io.disconnect() } else if (!once) setSeen(false) }, { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [once, margin])
  return [ref, seen] as const
}

export function Reveal({ children, delay = 0, as: Tag = 'div', kind = 'reveal', className = '' }: { children: ReactNode; delay?: number; as?: ElementType; kind?: 'reveal' | 'reveal-img'; className?: string }) {
  const [ref, seen] = useInView<HTMLElement>()
  return <Tag ref={ref} style={{ '--d': `${delay}ms` } as React.CSSProperties} className={`${kind} ${seen ? 'in' : ''} ${className}`}>{children}</Tag>
}

// Plays only while on screen and when the visitor hasn't asked for reduced motion.
export function Video({ src, poster, className = '' }: { src: string; poster: string; className?: string }) {
  const [ref, visible] = useInView<HTMLVideoElement>(false, '100px')
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (visible && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {})
    else v.pause()
  }, [visible, ref])
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" className={className} />
}
