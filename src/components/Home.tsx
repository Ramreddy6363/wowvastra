import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Arrows, ArrowsBelow, SlideVideo } from './Sliders'
import { Button, CategoryTile, Heading, TextLink, img } from './ui'

/* ───────── data ───────── */
const heroSlides = [
  ['hero-arch.jpg', 'Luxe Pret 2026', '50% 35%'], ['lehenga-lilac.jpg', 'Mijwan 2026', '50% 30%'], ['lehenga-bridal.jpg', 'Bridal Couture', '50% 30%'],
  ['p-velvet-lehenga.webp', 'Becoming', '50% 40%'], ['saree-navy.jpg', 'The Saree Edit', '50% 30%'], ['ivory-sherwani.webp', 'The Menswear Edit', '50% 30%'], ['p-couple.webp', 'Wedding Season', '50% 30%'],
] as const
const curated = ['lehenga-red.jpg', 'p-coord.webp', 'ivory-sherwani.webp', 'saree-pink.jpg']
const jewellery = [
  ['Necklace', 'detail-red.jpg'], ['Handchain', 'fabric-stack.jpg'], ['Rings', 'p-pearl-dress.webp'],
  ["Men's Jewellery", 'rose-anarkali.webp'], ['Earrings', 'hr-ivory.jpg'], ['Bracelets', 'lehenga-lilac.jpg'],
]
const luminous = ['lehenga-green.jpg', 'saree-navy.jpg', 'saree-pink.jpg', 'lehenga-orange.jpg', 'saree-sage.jpg', 'lehenga-yellow.jpg', 'p-banarasi-skirt.webp']
const stories = [
  { video: '/videos/story-saree.mp4', poster: 'lehenga-green.jpg' }, { poster: 'p-couple.webp' }, { video: '/videos/jewel.mp4', poster: 'hero-black-gold.webp' },
  { poster: 'lehenga-ivory.jpg' }, { poster: 'p-father-son.webp' },
]
const muses = [['The Rose Edit', 'hr-pink.jpg'], ['The Sage Edit', 'hr-sage.jpg'], ['The Lilac Edit', 'hr-lilac.jpg'], ['The Saffron Edit', 'hr-orange.jpg']]
const museLoop = [...muses, ...muses, ...muses]
const steps = [
  ['Initial Consultation', 'The first step to your couture order is the consultation, where we listen to your vision, occasion and style preferences before the design begins.'],
  ['Measurements', 'Our master tailors take detailed measurements, in the atelier or over a video call, so every line sits exactly as it should.'],
  ['Design Process', 'Your design is sketched, the fabrics and embroidery are chosen, and artisans begin the hand work, with progress shared along the way.'],
  ['Delivery', 'Finished pieces are fitted, finished and delivered insured, with a final alteration appointment if you need one.'],
]
const processSlides = ['lehenga-ivory.jpg', 'saree-mint.jpg', 'p-kanchipuram.webp']
const houseSlides = [['lehenga-orange.jpg', 'lehenga-yellow.jpg', 'saree-sage.jpg'], ['lehenga-red.jpg', 'saree-purple.jpg', 'lehenga-green.jpg']]

/* ───────── 1. hero slideshow: spv 1, loop, autoplay 8000, speed 2000, arrows + bullets ───────── */
function Hero() {
  return (
    <section id="hero" className="relative h-[520px] md:h-[620px] lg:h-[750px]">
      <Swiper modules={[Autoplay, Pagination]} slidesPerView={1} loop speed={2000} grabCursor autoplay={{ delay: 8000, disableOnInteraction: false }} pagination={{ el: '.hero-bullets', clickable: true }} className="size-full">
        {heroSlides.map(([src, title, pos]) => (
          <SwiperSlide key={title}>
            <img src={img(src)} alt="" style={{ objectPosition: pos }} className="size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-[340px] bg-gradient-to-b from-transparent to-black/70" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 px-[var(--mm-margin)] pb-[72px] lg:gap-6 lg:pb-[100px] lg:pl-[90px]">
              <h1 className="text-[length:var(--mm-fs-display)] font-light uppercase tracking-[3px] text-[var(--mm-cream)] lg:text-4xl">{title}</h1>
              <Button href="/category">Shop now</Button>
            </div>
          </SwiperSlide>
        ))}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-[230px] bg-gradient-to-b from-black/60 to-transparent lg:block" />
        <Arrows />
      </Swiper>
      <div className="hero-bullets absolute bottom-6 right-[var(--mm-margin)] z-10 text-white lg:bottom-10 lg:right-[90px]" />
    </section>
  )
}

/* ───────── 2. curated: spv 4, gap 4, autoplay 3000, speed 500 ───────── */
function Curated() {
  return (
    <section id="curated" className="mm-section flex flex-col gap-8 !px-0">
      <div className="px-[var(--mm-margin)]"><Heading title="Curated this season" subtitle="A blend of classic silhouettes and our signature shine, embodied by enigmatic sequins." /></div>
      <Swiper modules={[Autoplay]} slidesPerView={2} spaceBetween={4} speed={500} grabCursor autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }} breakpoints={{ 768: { slidesPerView: 3 }, 992: { slidesPerView: 4 } }} className="w-full">
        {curated.map((f) => (
          <SwiperSlide key={f}><Link to="/product" className="block"><img src={img(f)} alt="" loading="lazy" className="aspect-[353/530] w-full object-cover" /></Link></SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

/* ───────── 3. collection tiles: spv 6, gap 10, loop, autoplay 3000, speed 500 ───────── */
function Collection() {
  return (
    <section id="signature" className="mm-section flex flex-col gap-8 bg-white">
      <Heading title="The Signature Collection" />
      <Link to="/category" className="block"><img src={img('pearl-cape.webp')} alt="" loading="lazy" className="h-[170px] w-full object-cover md:h-[240px] lg:h-[296px]" /></Link>
      <Swiper modules={[Autoplay]} slidesPerView={2} spaceBetween={10} loop speed={500} grabCursor autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }} breakpoints={{ 576: { slidesPerView: 3 }, 992: { slidesPerView: 6 } }} className="w-full">
        {[...jewellery, ...jewellery].map(([l, f], i) => <SwiperSlide key={i}><CategoryTile label={l} image={f} /></SwiperSlide>)}
      </Swiper>
    </section>
  )
}

/* ───────── 4. high jewellery video band ───────── */
function HighJewellery() {
  return (
    <section id="high-jewellery" className="mm-section flex flex-col gap-5 bg-[var(--mm-ink)] lg:items-center">
      <div className="relative w-full lg:max-w-[1140px]">
        <SlideVideo src="/videos/jewel.mp4" poster={img('hero-black-gold.webp')} className="h-[300px] w-full object-cover md:h-[400px] lg:h-[593px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[193px] bg-gradient-to-b from-transparent to-black/70 lg:block" />
        <div className="hidden items-end justify-between px-14 pb-[56px] text-white lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex">
          <h2 className="text-xl uppercase tracking-[3px]">High Jewellery</h2>
          <TextLink light>Explore</TextLink>
        </div>
      </div>
      <h2 className="mm-h2 text-white lg:hidden">High Jewellery</h2>
      <div className="lg:hidden"><TextLink light>Explore</TextLink></div>
    </section>
  )
}

/* ───────── 5. luminous: fixed banner left; right slider spv 1, gap 30, loop, autoplay 3000, speed 1500, arrows below ───────── */
function Luminous() {
  return (
    <section id="luminous" className="grid bg-white lg:h-[751px] lg:grid-cols-2">
      <div className="relative min-h-[340px] overflow-hidden md:min-h-[480px] lg:min-h-0">
        <SlideVideo src="/videos/luminous.mp4" poster={img('lehenga-bridal.jpg')} className="absolute inset-0 size-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/45" />
        <div className="absolute left-[var(--mm-margin)] top-[var(--mm-margin)] max-w-[375px] text-white lg:left-16 lg:top-16">
          <h2 className="mm-display">Luminous</h2>
          <p className="mm-body mt-4">A new couture chapter in light, sequin and silk.</p>
        </div>
        <div className="absolute bottom-[var(--mm-margin)] left-[var(--mm-margin)] lg:bottom-10 lg:left-10"><Button href="/contact">Enquire</Button></div>
      </div>
      <div className="flex min-w-0 items-center py-[var(--mm-section)] lg:py-0">
        <Swiper modules={[Autoplay]} slidesPerView={1} spaceBetween={30} loop speed={1500} grabCursor autoplay={{ delay: 3000, disableOnInteraction: false }} breakpoints={{ 320: { spaceBetween: 15 }, 992: { spaceBetween: 30 } }} className="w-full">
          {luminous.map((f) => (
            <SwiperSlide key={f}>
              <Link to="/product" className="mx-auto block w-[70%] max-w-[356px] lg:w-[356px]"><img src={img(f)} alt="" loading="lazy" className="aspect-square w-full object-cover" /></Link>
            </SwiperSlide>
          ))}
          <ArrowsBelow />
        </Swiper>
      </div>
    </section>
  )
}

/* ───────── 6. vows: centred stories, spv 1.3, scale .9 inactive, blurred backdrop of active media ───────── */
function Vows() {
  const [active, setActive] = useState(0)
  return (
    <section id="vows" className="relative overflow-hidden bg-white py-[var(--mm-section)]">
      <div aria-hidden="true" className="absolute inset-0">
        {stories.map((s, n) => <img key={n} src={img(s.poster)} alt="" className={`absolute inset-0 size-full scale-150 object-contain blur-[100px] transition-opacity duration-300 ${n === active ? 'opacity-100' : 'opacity-0'}`} />)}
        <div className="absolute inset-0 bg-white/40" />
      </div>
      <div className="relative">
        <h2 className="mm-h2 mb-8 text-center text-[var(--mm-heading)] lg:hidden">Wow Vows</h2>
        <Swiper className="stories" slidesPerView={1.2} breakpoints={{ 768: { slidesPerView: 1.3 } }} centeredSlides loop speed={300} grabCursor modules={[Autoplay]} autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }} onRealIndexChange={(s) => setActive(s.realIndex)}>
          {stories.map((s, n) => (
            <SwiperSlide key={n}>
              <div className="relative mx-auto aspect-[1096/614] max-h-[614px] w-full overflow-hidden rounded-2xl">
                {s.video
                  ? <SlideVideo src={s.video} poster={img(s.poster)} controls className="size-full object-cover" />
                  : <img src={img(s.poster)} alt="" className="size-full object-cover" />}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-b from-transparent to-black/60" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-6 pb-6 text-white lg:px-14 lg:pb-12">
                  <span className="text-[length:var(--mm-fs-h2)] uppercase tracking-[3px] text-[#E8CFA0]">Wow Vows</span>
                  <TextLink light>explore ›</TextLink>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

/* ───────── 7. muses: centred, spv 3.5, gap 60, loop, autoplay 1000, speed 500, drag off ───────── */
function Muses() {
  return (
    <section id="muses" className="mm-section flex flex-col gap-8 !px-0">
      <div className="px-[var(--mm-margin)]"><Heading title="The Muse Edits" subtitle="Colour stories drawn from our latest couture, styled for the season ahead." /></div>
      <Swiper modules={[Autoplay]} centeredSlides loop slidesPerView={1.6} spaceBetween={30} speed={500} allowTouchMove={false} autoplay={{ delay: 1000, disableOnInteraction: false, pauseOnMouseEnter: true }} breakpoints={{ 576: { slidesPerView: 2.5 }, 992: { slidesPerView: 3.5, spaceBetween: 60 } }} className="w-full">
        {museLoop.map(([n, f], i) => (
          <SwiperSlide key={i}><CategoryTile label={n} image={f} ratio="aspect-[364/466]" /></SwiperSlide>
        ))}
      </Swiper>
      <div className="flex justify-center"><TextLink>View all</TextLink></div>
    </section>
  )
}

/* ───────── 8. becoming banner video ───────── */
function Becoming() {
  return (
    <section id="becoming" className="relative flex h-[420px] flex-col items-center justify-center gap-5 overflow-hidden text-white md:h-[560px] lg:h-[765px] lg:gap-8">
      <SlideVideo src="/videos/becoming.mp4" poster={img('p-velvet-lehenga.webp')} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-black/30" />
      <h2 className="mm-display relative">Becoming</h2>
      <div className="relative"><Button variant="glass" href="/category">View the collection</Button></div>
    </section>
  )
}

/* ───────── 9. couture process: accordion + slider (spv 1, loop, autoplay 3000, speed 500, bullets) ───────── */
function Process() {
  const [open, setOpen] = useState(0)
  return (
    <section id="couture-process" className="mm-section grid gap-8 bg-white lg:grid-cols-[380px_1fr] lg:gap-[var(--mm-margin)] lg:py-0">
      <div className="flex flex-col gap-8 lg:justify-center lg:py-[var(--mm-section)]">
        <h2 className="mm-h2 text-center text-[var(--mm-brown)] lg:text-left lg:text-[32px]">The couture process</h2>
        <div className="border-t border-[var(--mm-line)]">
          {steps.map(([t, body], i) => (
            <div key={t} className="border-b border-[var(--mm-line)]">
              <button aria-expanded={open === i} className="flex min-h-[60px] w-full items-center justify-between text-left text-[13px] uppercase tracking-[1.5px] text-[#333] lg:text-[17px]" onClick={() => setOpen(open === i ? -1 : i)}>
                {t}{open === i ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><p className="mm-body overflow-hidden text-[var(--mm-brown)]"><span className="block pb-5">{body}</span></p></div>
            </div>
          ))}
        </div>
        <Button variant="primary" block href="/contact">Book an appointment</Button>
      </div>
      <div className="relative min-w-0">
        <Swiper modules={[Autoplay, Pagination]} slidesPerView={1} spaceBetween={15} loop speed={500} grabCursor autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }} pagination={{ el: '.process-bullets', clickable: true }}>
          {processSlides.map((f) => <SwiperSlide key={f}><img src={img(f)} alt="" loading="lazy" className="h-[360px] w-full object-cover md:h-[560px] lg:h-[940px]" /></SwiperSlide>)}
        </Swiper>
        <div className="process-bullets absolute inset-x-0 bottom-5 z-10 text-center text-white" />
      </div>
    </section>
  )
}

/* ───────── 10. house: spv 1, loop, autoplay 3000, speed 500, bullets, hover pauses ───────── */
function House() {
  return (
    <section id="the-house" className="relative bg-white">
      <Swiper modules={[Autoplay, Pagination]} slidesPerView={1} loop speed={500} grabCursor autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }} pagination={{ el: '.house-bullets', clickable: true }}>
        {houseSlides.map((row, n) => (
          <SwiperSlide key={n}>
            <div className="grid lg:h-[885px] lg:grid-cols-3">
              {row.map((f, i) => <img key={f} src={img(f)} alt="" loading="lazy" className={`h-[340px] w-full object-cover md:h-[480px] lg:h-[885px] ${i ? 'max-lg:hidden' : ''}`} />)}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-[360px] bg-gradient-to-b from-transparent to-black/70 lg:block" />
      <div className="house-bullets absolute right-[var(--mm-margin)] top-[300px] z-10 text-white lg:bottom-10 lg:right-[var(--mm-margin)] lg:top-auto" />
      <div className="mm-section z-10 flex flex-col items-start gap-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:max-w-[560px] lg:text-white">
        <h2 className="mm-h2 text-[var(--mm-heading)] lg:text-[32px] lg:leading-tight lg:text-white">The house of Wow Vastra</h2>
        <p className="mm-body text-[var(--mm-brown)] lg:text-white">For decades, Wow Vastra has dressed brides, grooms and families in hand-embroidered couture, blending heritage craft with a modern sense of glamour.</p>
        <TextLink href="/about">Read more</TextLink>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero /><Curated /><Collection /><HighJewellery /><Luminous /><Vows /><Muses /><Becoming /><Process /><House />
    </>
  )
}
