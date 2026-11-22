import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { HeroCarousel } from './HeroCarousel'
import { Reveal, Video } from './Motion'
import { Button, CategoryTile, Heading, TextLink, img } from './ui'

const curated = ['lehenga-red.jpg', 'p-coord.webp', 'ivory-sherwani.webp', 'saree-pink.jpg']
const jewellery = [
  ['Necklace', 'detail-red.jpg'], ['Handchain', 'fabric-stack.jpg'], ['Rings', 'p-pearl-dress.webp'],
  ["Men's Jewellery", 'rose-anarkali.webp'], ['Earrings', 'hr-ivory.jpg'], ['Bracelets', 'lehenga-lilac.jpg'],
]
const products = [
  ['Emerald Zardozi Lehenga', '₹2,45,000', 'lehenga-green.jpg'], ['Banarasi Silk Skirt Set', '₹1,18,000', 'p-banarasi-skirt.webp'],
  ['Silk Kurta Set', '₹78,000', 'p-men-silk.webp'], ['Navy Sequin Saree', '₹96,000', 'saree-navy.jpg'],
]
const stars = [
  ['The Rose Edit', 'hr-pink.jpg', 'aspect-[364/466]'], ['The Sage Edit', 'hr-sage.jpg', 'aspect-[364/539]'],
  ['The Lilac Edit', 'hr-lilac.jpg', 'aspect-[364/466]'], ['The Saffron Edit', 'hr-orange.jpg', 'aspect-[364/393]'],
]
const steps = [
  ['Initial Consultation', 'The first step to your couture order is the consultation, where we listen to your vision, occasion and style preferences before the design begins.'],
  ['Measurements', 'Our master tailors take detailed measurements, in the atelier or over a video call, so every line sits exactly as it should.'],
  ['Design Process', 'Your design is sketched, the fabrics and embroidery are chosen, and artisans begin the hand work, with progress shared along the way.'],
  ['Delivery', 'Finished pieces are fitted, finished and delivered insured, with a final alteration appointment if you need one.'],
]
const words = ['Couture', 'Bridal', 'Menswear', 'High Jewellery', 'Luxe Pret', 'Handcrafted in Hyderabad']

function Marquee() {
  const row = words.map((w) => <span key={w} className="mx-8 text-xs uppercase tracking-[6px] lg:text-sm">{w} <span className="mx-8 text-[var(--mm-gold)]">✦</span></span>)
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-[var(--mm-line)] py-4 text-[var(--mm-brown)]">
      <div className="marquee flex w-max whitespace-nowrap">{row}{row}</div>
    </div>
  )
}

function Curated() {
  return (
    <section id="curated" className="mm-section flex flex-col gap-8">
      <Reveal><Heading title="Curated this season" subtitle="A blend of classic silhouettes and our signature shine, embodied by enigmatic sequins." /></Reveal>
      <div className="grid grid-cols-2 gap-[var(--mm-gutter)] lg:grid-cols-4">
        {curated.map((f, i) => (
          <Reveal key={f} delay={i * 120} kind="reveal-img">
            <Link to="/product" className="zoom block"><img src={img(f)} alt="" loading="lazy" className="aspect-[353/530] w-full object-cover" /></Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Collection() {
  return (
    <section id="signature" className="mm-section flex flex-col gap-8 bg-white">
      <Reveal><Heading title="The Signature Collection" /></Reveal>
      <Reveal kind="reveal-img"><Link to="/category" className="zoom block"><img src={img('pearl-cape.webp')} alt="" loading="lazy" className="h-[170px] w-full object-cover md:h-[240px] lg:h-[296px]" /></Link></Reveal>
      <div className="grid grid-cols-2 gap-[var(--mm-gutter)] md:grid-cols-3 lg:grid-cols-6">
        {jewellery.map(([l, f], i) => <Reveal key={l} delay={i * 80}><CategoryTile label={l} image={f} /></Reveal>)}
      </div>
    </section>
  )
}

function HighJewellery() {
  return (
    <section id="high-jewellery" className="mm-section flex flex-col gap-5 bg-[var(--mm-ink)] lg:items-center">
      <Reveal kind="reveal-img" className="relative w-full lg:max-w-[1140px]">
        <div className="zoom"><Video src="/videos/jewel.mp4" poster={img('hero-black-gold.webp')} className="h-[300px] w-full object-cover md:h-[400px] lg:h-[593px]" /></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[193px] bg-gradient-to-b from-transparent to-black/70 lg:block" />
        <div className="hidden items-end justify-between px-14 pb-[56px] text-white lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex">
          <h2 className="text-xl uppercase tracking-[3px]">High Jewellery</h2>
          <TextLink light>Explore</TextLink>
        </div>
      </Reveal>
      <h2 className="mm-h2 text-white lg:hidden">High Jewellery</h2>
      <div className="lg:hidden"><TextLink light>Explore</TextLink></div>
    </section>
  )
}

function Luminous() {
  return (
    <section id="luminous" className="grid bg-[var(--mm-accent)] text-white lg:h-[751px] lg:grid-cols-[683px_1fr] lg:grid-rows-1 lg:bg-white lg:text-inherit">
      <div className="relative overflow-hidden">
        <Video src="/videos/luminous.mp4" poster={img('lehenga-bridal.jpg')} className="h-[340px] w-full object-cover md:h-[480px] lg:absolute lg:inset-0 lg:h-full" />
        <div className="absolute bottom-10 left-[90px] hidden lg:block"><Button href="/contact">Enquire</Button></div>
      </div>
      <Reveal className="mm-section flex flex-col items-start gap-5 lg:hidden">
        <h2 className="mm-display">Luminous</h2>
        <p className="mm-body">A new couture chapter in light, sequin and silk.</p>
        <Button href="/contact">Enquire</Button>
      </Reveal>
      <div className="hidden items-center justify-center gap-[var(--mm-gutter)] lg:flex">
        {['lehenga-green.jpg', 'saree-navy.jpg'].map((f, i) => (
          <Reveal key={f} delay={i * 200} kind="reveal-img"><Link to="/product" className="zoom block"><img src={img(f)} alt="" loading="lazy" className="size-[356px] object-cover" /></Link></Reveal>
        ))}
      </div>
    </section>
  )
}

function Bestselling() {
  return (
    <section id="bestselling" className="mm-section flex flex-col gap-8 lg:hidden">
      <Reveal><Heading title="Bestselling" /></Reveal>
      <div className="grid grid-cols-2 gap-[var(--mm-gutter)] md:grid-cols-4">
        {products.map(([n, p, f], i) => (
          <Reveal key={n} delay={i * 100}>
            <Link to="/product" className="group flex flex-col gap-2">
              <div className="zoom"><img src={img(f)} alt={n} loading="lazy" className="aspect-[2/3] w-full object-cover" /></div>
              <span className="text-[length:var(--mm-fs-body-lg)] text-[var(--mm-brown)]">{n}</span>
              <span className="text-[length:var(--mm-fs-small)] tracking-[1px] text-[var(--mm-grey-dark)]">{p}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Vows() {
  return (
    <section id="vows" className="mm-section flex flex-col gap-8 bg-white lg:bg-transparent lg:px-0 lg:pb-[140px]">
      <Reveal><Heading title="Wow Vows" className="lg:hidden" /></Reveal>
      <Reveal kind="reveal-img" className="relative lg:mx-auto lg:w-[1096px] lg:max-w-full">
        <div className="zoom"><img src={img('p-couple.webp')} alt="" loading="lazy" className="aspect-[1096/614] w-full object-cover object-[50%_40%] max-lg:aspect-auto max-lg:h-[380px]" /></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[289px] bg-gradient-to-b from-transparent to-black/60 lg:block" />
        <div className="hidden items-end justify-between px-14 pb-[56px] text-white lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex">
          <h2 className="text-[32px] uppercase tracking-[3px]">Wow Vows</h2>
          <TextLink light>Explore</TextLink>
        </div>
      </Reveal>
      <div className="lg:hidden"><TextLink>Explore</TextLink></div>
    </section>
  )
}

function Muses() {
  return (
    <section id="muses" className="mm-section flex flex-col gap-8">
      <Reveal><Heading title="The Muse Edits" subtitle="Colour stories drawn from our latest couture, styled for the season ahead." /></Reveal>
      <div className="grid grid-cols-2 items-start gap-[var(--mm-gutter)] lg:grid-cols-4">
        {stars.map(([n, f, r], i) => <Reveal key={n} delay={i * 120}><CategoryTile label={n} image={f} ratio={r} /></Reveal>)}
      </div>
      <div className="hidden justify-center lg:flex"><TextLink>View all</TextLink></div>
    </section>
  )
}

function Becoming() {
  return (
    <section id="becoming" className="relative flex h-[420px] flex-col items-center justify-center gap-5 overflow-hidden text-white md:h-[560px] lg:h-[765px] lg:gap-8">
      <Video src="/videos/becoming.mp4" poster={img('p-velvet-lehenga.webp')} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-black/30" />
      <Reveal className="relative"><h2 className="mm-display">Becoming</h2></Reveal>
      <Reveal delay={200} className="relative"><Button variant="glass" href="/category">View the collection</Button></Reveal>
    </section>
  )
}

function Process() {
  const [open, setOpen] = useState(0)
  return (
    <section id="couture-process" className="mm-section grid gap-8 bg-white lg:grid-cols-[380px_1fr] lg:gap-[var(--mm-margin)] lg:py-0">
      <Reveal className="flex flex-col gap-8 lg:justify-center lg:py-[var(--mm-section)]">
        <h2 className="mm-h2 text-center text-[var(--mm-brown)] lg:text-left lg:text-[32px]">The couture process</h2>
        <div className="border-t border-[var(--mm-line)]">
          {steps.map(([t, body], i) => (
            <div key={t} className="border-b border-[var(--mm-line)]">
              <button aria-expanded={open === i} className="flex min-h-[60px] w-full items-center justify-between text-left text-[13px] uppercase tracking-[1.5px] text-[#333] lg:text-[17px]" onClick={() => setOpen(open === i ? -1 : i)}>
                {t}{open === i ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><p className="mm-body overflow-hidden pb-0 text-[var(--mm-brown)]"><span className="block pb-5">{body}</span></p></div>
            </div>
          ))}
        </div>
        <Button variant="primary" block href="/contact">Book an appointment</Button>
      </Reveal>
      <Reveal kind="reveal-img" className="zoom"><img src={img('lehenga-ivory.jpg')} alt="" loading="lazy" className="h-[360px] w-full object-cover md:h-[560px] lg:h-[940px]" /></Reveal>
    </section>
  )
}

function House() {
  return (
    <section id="the-house" className="grid bg-white lg:relative lg:h-[885px] lg:grid-cols-3">
      {['lehenga-orange.jpg', 'lehenga-yellow.jpg', 'saree-sage.jpg'].map((f, i) => (
        <Reveal key={f} kind="reveal-img" delay={i * 150} className={`zoom ${i ? 'max-lg:hidden' : ''}`}><img src={img(f)} alt="" loading="lazy" className="h-[340px] w-full object-cover md:h-[480px] lg:h-[885px]" /></Reveal>
      ))}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[360px] bg-gradient-to-b from-transparent to-black/70 lg:block" />
      <Reveal className="mm-section flex flex-col items-start gap-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:max-w-[560px] lg:text-white">
        <h2 className="mm-h2 text-[var(--mm-heading)] lg:text-[32px] lg:leading-tight lg:text-white">The house of Wow Vastra</h2>
        <p className="mm-body text-[var(--mm-brown)] lg:text-white">For decades, Wow Vastra has dressed brides, grooms and families in hand-embroidered couture, blending heritage craft with a modern sense of glamour.</p>
        <TextLink href="/about">Read more</TextLink>
      </Reveal>
    </section>
  )
}

export function Home() {
  return (
    <>
      <HeroCarousel /><Marquee /><Curated /><Collection /><HighJewellery /><Luminous /><Bestselling />
      <Vows /><Muses /><Becoming /><Process /><House />
    </>
  )
}
