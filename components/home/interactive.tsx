/* eslint-disable react/display-name -- slides are render props, not components */
"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { VideoBlock } from "@/components/ui/VideoBlock";
import { Slider } from "@/components/ui/Slider";
import { luminousPreset, processPreset, vowsPreset } from "@/lib/sliderPresets";
import { Button } from "@/components/ui/Button";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { luminousVideos, processSteps, vows } from "@/content/home";

export function HighJewellery() {
  return (
    <section aria-label="High Jewellery film" className="bg-gradient-to-b from-surface via-[#b9b4af] to-surface px-margin py-sp-10 lg:px-[60px] lg:py-[24px]">
      <div className="relative mx-auto aspect-[714/360] max-w-[1240px] lg:aspect-[1240/645]">
        <VideoBlock progress src="/videos/jewel.mp4" poster="/images/generated-3.webp" label="High Jewellery film" rounded="rounded-xl" className="size-full" controlsClass="bottom-sp-48 right-sp-10 lg:bottom-[36px] lg:right-[44px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between rounded-b-xl bg-gradient-to-t from-overlay to-transparent px-sp-16 pb-sp-16 text-on-dark lg:px-[44px] lg:pb-[36px]">
          <h2 className="text-sm uppercase tracking-button lg:text-xl lg:tracking-[4px]">High Jewellery</h2>
          <Link href="/collections/jewellery" className="pointer-events-auto inline-flex min-h-touch items-center text-xs lowercase tracking-label hover:opacity-70 lg:mr-[80px]">explore ›</Link>
        </div>
      </div>
    </section>
  );
}

export function Luminous() {
  return (
    <section aria-labelledby="lum-h" className="grid bg-surface lg:h-[620px] lg:grid-cols-2">
      <div className="relative flex min-h-[380px] flex-col justify-between gap-sp-20 overflow-hidden bg-gradient-to-b from-[#f3e7e4] to-[#ead9d4] px-sp-32 pb-sp-32 pt-sp-32 md:min-h-[480px] lg:px-[50px] lg:pb-[32px] lg:pt-[48px]">
        <div className="pointer-events-none absolute bottom-0 right-0 h-[240px] w-full md:h-[360px] md:w-[420px] lg:h-[420px] lg:w-[480px]">
          <Image src="/images/pearl-cape.webp" alt="" fill sizes="504px" className="object-cover opacity-90 [mask-image:linear-gradient(to_top,black_40%,transparent_95%)]" />
        </div>
        <div className="relative max-w-[620px] text-wine">
          <p className="text-[16px] uppercase tracking-[0.5px]">Paris Haute Couture</p>
          <h2 id="lum-h" className="font-script text-[72px] font-normal leading-[90px]">High Jewellery</h2>
          <p className="mt-sp-10 text-xs uppercase tracking-button">Collection 2026</p>
          <p className="mt-sp-16 max-w-[460px] text-[15px] leading-[23px]">Celebrating the House&apos;s signature language with our High Jewellery collection. From sculptural brooches and statement ear cuffs to necklaces that embody craftsmanship, glamour and exquisite design.</p>
        </div>
        <div className="relative"><Button variant="light" href="/pages/contact" className="h-[49px] px-[30px]">Enquire</Button></div>
      </div>
      <div className="flex flex-col items-center px-margin py-sp-32 lg:justify-start lg:py-0 lg:pt-[100px]">
        <Slider label="Luminous films" preset={luminousPreset} fallbackSlideClassName="basis-full" arrows arrowsClassName="mt-sp-20 flex justify-center gap-sp-10 lg:mt-sp-32 lg:gap-[24px]" pauseClassName="mt-sp-10 flex justify-center" className="w-[240px] md:w-[300px] lg:w-[365px]"
          items={luminousVideos.map((v) => (active: boolean) => <div className="relative size-[240px] md:size-[300px] lg:size-[365px]"><VideoBlock active={active} src={v.src} poster={v.poster} label={v.label} className="size-full" controlsClass="bottom-sp-5 right-sp-5" /></div>)} />
      </div>
    </section>
  );
}

export function VowsSlider() {
  return (
    <section aria-labelledby="vows-h" className="bg-surface py-sp-16 lg:py-[40px] lg:pl-[100px] lg:pr-0">
      <h2 id="vows-h" className="sr-only">WV Vows</h2>
      <Slider label="WV Vows films" preset={vowsPreset} fallbackSlideClassName="basis-[83%] md:basis-[77%] xl:basis-[640px] xl:mr-[60px]" pauseControl pauseClassName="mt-sp-16 flex justify-center" className="overflow-hidden" slideClassName="xl:!w-[640px]"
        items={vows.map((v) => (active: boolean) => (
          <div className="relative mx-sp-5 aspect-[640/440] xl:mx-0">
            <VideoBlock progress active={active} src={v.src} poster={v.poster} label="WV Vows film" rounded="rounded-xl" className="size-full" controlsClass="bottom-[88px] right-sp-10 lg:right-[44px]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between rounded-b-xl bg-gradient-to-t from-overlay to-transparent px-sp-16 pb-sp-16 lg:px-[44px] lg:pb-[36px]">
              <span className="text-lg uppercase tracking-button text-gold-label lg:text-xl lg:tracking-[4px]">WV Vows</span>
              <Link href="/collections/lehengas" className="pointer-events-auto inline-flex min-h-touch items-center text-xs lowercase tracking-label text-on-dark transition-opacity hover:opacity-70">explore ›</Link>
            </div>
          </div>
        ))} />
    </section>
  );
}

export function Becoming() {
  return (
    <section aria-labelledby="becoming-h" className="bg-surface">
      <div className="relative h-[320px] md:h-[620px] lg:h-[760px]">
        <VideoBlock progress src="/videos/becoming.mp4" poster="/images/generated.webp" label="Becoming film" className="absolute inset-0" controlsClass="bottom-sp-16 right-sp-16 lg:bottom-[1px] lg:right-[46px]" />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end gap-[30px] bg-gradient-to-t from-black/60 via-black/15 to-transparent pb-sp-48 text-on-dark lg:pb-[60px]">
          <h2 id="becoming-h" className="text-[28px] font-normal uppercase tracking-heading">Becoming</h2>
          <div className="pointer-events-auto"><Button variant="glass" href="/collections/becoming" className="h-[48px] px-[30px]">View the collection</Button></div>
        </div>
      </div>
    </section>
  );
}

export function CoutureProcess() {
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="process-h" className="grid bg-surface lg:h-[640px] lg:grid-cols-2">
      <div className="flex flex-col gap-sp-20 bg-surface-muted px-margin py-section lg:p-[48px]">
        <h2 id="process-h" className="text-[30px] font-normal uppercase leading-tight tracking-heading text-brand lg:max-w-[580px]">The couture process</h2>
        <div className="flex max-w-[580px] flex-col gap-sp-20">
          {processSteps.map((s, j) => <AccordionItem key={s.title} variant="panel" title={s.title} open={open === j} onToggle={() => setOpen(open === j ? -1 : j)}>{s.body}</AccordionItem>)}
        </div>
      </div>
      <div className="relative min-h-[360px] lg:min-h-0">
        <Slider label="Couture process films" preset={processPreset} fallbackSlideClassName="basis-full" dots pauseControl activeIndex={open} onIndexChange={setOpen} className="absolute inset-0" swiperClassName="size-full" slideClassName="!h-full"
          dotsClassName="absolute inset-x-0 bottom-sp-10 z-10 flex justify-center text-on-dark" pauseClassName="absolute right-sp-10 top-sp-10 z-10 text-on-dark"
          items={processSteps.map((st) => (active: boolean) => <div className="relative size-full min-h-[360px] lg:min-h-0"><VideoBlock progress active={active} src={st.video} poster={st.poster} label={`${st.title} film`} className="absolute inset-0" controlsClass="bottom-[10px] right-[40px]" /></div>)} />
        <div className="absolute bottom-sp-32 left-0 z-10 lg:bottom-[40px]"><Button variant="glass" href="/pages/contact" className="h-[49px] px-[30px]">Book an appointment</Button></div>
      </div>
    </section>
  );
}
