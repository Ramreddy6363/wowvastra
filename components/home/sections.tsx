import Image from "next/image";
import Link from "next/link";
import { Slider } from "@/components/ui/Slider";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/small";
import { curated, jewellery, muses, founderSlides } from "@/content/home";
import { founderPreset, inWvPreset, jewelleryPreset, tilesPreset } from "@/lib/sliderPresets";

const overlayArrows = "pointer-events-none absolute inset-x-sp-10 top-1/2 z-10 flex -translate-y-1/2 justify-between [&>button]:pointer-events-auto [&>button]:bg-surface/80";

export function Curated() {
  return (
    <section aria-labelledby="curated-h" className="bg-surface pt-section lg:pb-[60px] lg:pt-[100px]">
      <Reveal className="mx-auto flex flex-col items-center gap-sp-20 px-margin text-center">
        <h2 id="curated-h" className="text-h2 font-normal uppercase leading-none tracking-[6px] text-ink/75">Curated this season</h2>
        <p className="max-w-[420px] text-md leading-[22px] tracking-[1px] text-ink-2">A blend of classic silhouettes and our signature shine, embodied by enigmatic sequins.</p>
      </Reveal>
      <Slider label="Curated this season" preset={tilesPreset} fallbackSlideClassName="basis-[66%] pr-[4px] md:basis-1/3 lg:basis-1/4" arrows arrowsClassName={overlayArrows} pauseControl pauseClassName="mt-sp-10 flex justify-center lg:absolute lg:-bottom-[52px] lg:right-sp-16 lg:mt-0" className="relative mt-sp-32 lg:mt-[56px]"
        items={curated.map((c, k) => (
          <Link key={c.label} href={c.href} className="group relative block aspect-[2/3] overflow-hidden focus-visible:z-10 lg:aspect-auto lg:h-[536px]">
            <Image src={c.image} alt="" fill sizes="(min-width:992px) 25vw, 60vw" priority={k < 2} className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-[160px] bg-gradient-to-t from-overlay to-transparent" />
            <span className="absolute inset-x-0 bottom-sp-20 text-center text-lg uppercase tracking-button text-on-dark lg:bottom-[28px] lg:text-xl lg:tracking-[4px]">{c.label}</span>
          </Link>
        ))} />
    </section>
  );
}

export function Quote() {
  return (
    <section aria-label="Our philosophy" className="px-margin pb-sp-20 pt-[40px]">
      <blockquote className="mx-auto max-w-[700px] text-center text-md leading-[1.5] md:text-xl lg:text-[24px] lg:leading-9">
        <p>“Each piece is an everyday icon - designed to reflect your individuality and be worn, loved, and treasured.”</p>
      </blockquote>
    </section>
  );
}

export function JewelleryCategories() {
  const tile = (j: (typeof jewellery)[number], k: number) => (
    <Link key={`${j.label}-${k}`} href="/collections/jewellery" className="group flex flex-col gap-[12px]">
      <span className="relative block aspect-square overflow-hidden"><Image src={j.image} alt="" fill sizes="(min-width:1024px) 226px, 240px" className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none" /></span>
      <span className="flex flex-wrap items-start justify-between gap-x-sp-10 gap-y-sp-5 px-sp-5 lg:px-sp-10">
        <span className="text-xs uppercase leading-[14px] tracking-label text-brand">{j.label}</span>
        <span className="shrink-0 text-xs uppercase leading-[14px] underline underline-offset-4">Discover</span>
      </span>
    </Link>
  );
  return (
    <section aria-label="Jewellery categories" className="pb-section pt-[40px] lg:pb-[60px]">
      <Slider label="Jewellery categories" preset={jewelleryPreset} fallbackSlideClassName="basis-1/2 pr-[5px] sm:basis-1/3 md:basis-1/5 lg:basis-1/6" arrows arrowsClassName={overlayArrows} pauseClassName="mt-sp-10 flex justify-center" className="relative px-margin lg:px-sp-16" items={[...jewellery, ...jewellery].map(tile)} />
    </section>
  );
}

export function InWV() {
  return (
    <section aria-labelledby="inwv-h" className="bg-surface pb-[60px] pt-[80px]">
      <Reveal className="mx-auto flex flex-col items-center gap-[12px] px-margin text-center">
        <h2 id="inwv-h" className="text-[30px] font-normal uppercase leading-[30px] tracking-[4px] text-ink/75">In WV</h2>
        <p className="max-w-[300px] text-md leading-[22px] tracking-[1px] text-ink-2">Where dreams are draped in couture and stars become muse.</p>
      </Reveal>
      <Slider label="In WV muses" preset={inWvPreset} fallbackSlideClassName="basis-[66%] pr-[30px] sm:basis-[40%] md:basis-[28%] lg:pr-[60px]" arrows arrowsClassName={overlayArrows} pauseClassName="mt-sp-10 flex justify-center lg:absolute lg:-bottom-[48px] lg:right-sp-16 lg:mt-0" className="relative mt-sp-20 lg:mt-[60px]" swiperClassName="[&_.swiper-wrapper]:items-center py-[40px]! lg:h-[588px] lg:py-0!"
        items={muses.map((m) => (
          <Link key={m.name} href="/collections/lehengas" className="inwv-card group flex flex-col items-center gap-[14px]">
            <span className="inwv-img relative block w-full overflow-hidden rounded-[20px]"><Image src={m.image} alt="" fill sizes="(min-width:1024px) 366px, 300px" className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transform-none" /></span>
            <span className="text-lg uppercase tracking-[1px] text-brand group-hover:underline">{m.name}</span>
          </Link>
        ))} />
      <div className="mt-[60px] text-center"><TextLink href="/collections/lehengas" className="leading-[14px] tracking-[3px]">View all</TextLink></div>
    </section>
  );
}

export function Founder() {
  return (
    <section aria-labelledby="founder-h" className="bg-surface px-margin py-sp-64 lg:px-0 lg:py-[100px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-sp-32 lg:grid-cols-[1fr_minmax(300px,472px)_1fr] lg:gap-sp-24 xl:gap-0">
        <Reveal className="flex flex-col gap-sp-24 lg:max-w-[340px] lg:pl-sp-32 xl:pl-[75px]">
          <h2 id="founder-h" className="max-w-[240px] text-[34px] font-normal uppercase leading-[39px] tracking-heading text-brand">The Founder</h2>
          <p className="text-md leading-[22px] tracking-[0.5px] text-ink-2">Smrutha Santhosh founded Wow Vastra to offer the complete look: couture, bridal, menswear, kidswear and ready-to-wear, made with care for every celebration.</p>
        </Reveal>
        <Slider label="The Founder" preset={founderPreset} fallbackSlideClassName="basis-full" dots pauseControl dotsClassName="absolute inset-x-0 bottom-sp-10 z-10 flex justify-center text-on-dark" pauseClassName="absolute right-sp-10 top-sp-10 z-10 text-on-dark" className="relative mx-auto w-full max-w-[472px] overflow-hidden rounded-xl"
          items={founderSlides.map((f) => (
            <div key={f.src} className="relative aspect-[472/566] w-full"><Image src={f.src} alt={f.alt} fill sizes="(min-width:1024px) 472px, 90vw" className="object-cover" /></div>
          ))} />
        <Reveal className="flex flex-col lg:pl-sp-16 xl:pl-[69px]">
          <p className="font-script text-[52px] leading-none text-ink" aria-label="Signature: Smrutha Santhosh">Smrutha Santhosh</p>
        </Reveal>
      </div>
    </section>
  );
}
