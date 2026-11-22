import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button, img } from './ui'

const slides = [
  { src: 'hero-arch.jpg', pos: '50% 35%', title: 'Luxe Pret 2026', cta: 'Shop now' },
  { src: 'lehenga-bridal.jpg', pos: '50% 30%', title: 'Bridal Couture', cta: 'Explore bridal' },
  { src: 'hero-black-gold.webp', pos: '50% 30%', title: 'High Jewellery', cta: 'Discover' },
  { src: 'p-velvet-lehenga.webp', pos: '50% 40%', title: 'The Velvet Edit', cta: 'View the collection' },
  { src: 'p-couple.webp', pos: '50% 30%', title: 'Wedding Season', cta: 'Shop the edit' },
]
const DELAY = 6000

export function HeroCarousel() {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const reduced = useRef(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  const go = (n: number) => setI((n + slides.length) % slides.length)

  useEffect(() => {
    if (hold || reduced.current) return
    const t = setTimeout(() => go(i + 1), DELAY)
    return () => clearTimeout(t)
  }, [i, hold])

  return (
    <section id="hero" aria-roledescription="carousel" aria-label="Featured collections" className="relative h-[520px] overflow-hidden bg-[var(--mm-ink)] md:h-[620px] lg:h-[750px]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      {slides.map((s, n) => (
        <div key={s.title} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${slides.length}`} aria-hidden={n !== i}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${n === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
          <img src={img(s.src)} alt="" style={{ objectPosition: s.pos }} className={`size-full object-cover ${n === i ? 'kenburns' : ''}`} />
          <div className="absolute inset-x-0 bottom-0 h-[340px] bg-gradient-to-b from-transparent to-black/70" />
          {n === i && (
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 px-[var(--mm-margin)] pb-[72px] lg:gap-6 lg:pb-[110px] lg:pl-[90px]">
              <h1 className="rise text-[length:var(--mm-fs-display)] font-light uppercase tracking-[3px] text-[var(--mm-cream)] lg:text-4xl">{s.title}</h1>
              <div className="rise" style={{ '--d': '250ms' } as React.CSSProperties}><Button href="/category">{s.cta}</Button></div>
            </div>
          )}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[230px] bg-gradient-to-b from-black/60 to-transparent lg:block" />

      <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-[var(--mm-margin)] lg:bottom-10 lg:px-[90px]">
        <div className="flex gap-3">
          {slides.map((s, n) => (
            <button key={s.title} aria-label={`Show slide ${n + 1}`} aria-current={n === i} onClick={() => go(n)} className="flex h-11 w-9 items-center md:w-11">
              <span className="relative block h-[2px] w-full overflow-hidden bg-white/40">
                {n === i && <span key={i} style={reduced.current ? undefined : { animation: `fill ${DELAY}ms linear both`, animationPlayState: hold ? 'paused' : 'running' }} className="absolute inset-0 origin-left bg-white" />}
              </span>
            </button>
          ))}
        </div>
        <div className="hidden gap-2 text-white md:flex">
          <button aria-label="Previous slide" onClick={() => go(i - 1)} className="flex size-11 items-center justify-center border border-white/50 backdrop-blur-sm hover:bg-white/20"><ChevronLeft size={20} strokeWidth={1.5} /></button>
          <button aria-label="Next slide" onClick={() => go(i + 1)} className="flex size-11 items-center justify-center border border-white/50 backdrop-blur-sm hover:bg-white/20"><ChevronRight size={20} strokeWidth={1.5} /></button>
        </div>
      </div>
    </section>
  )
}
