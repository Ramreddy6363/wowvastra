import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, MapPin, Phone, Clock } from "lucide-react";
import { VideoBlock } from "@/components/ui/VideoBlock";
import { Button } from "@/components/ui/Button";
import { CardGrid, PageTitle, PlainBanner } from "./shared";
import { associations, faqs, press, runways, stores, sustainability } from "@/content/pages";
import { processSteps } from "@/content/home";

export function CouturePage() {
  return (
    <>
      <PageTitle>Couture process</PageTitle>
      <ol>
        {processSteps.map((s, k) => (
          <li key={s.title} className={`grid items-center bg-surface lg:min-h-[480px] lg:grid-cols-2 lg:px-sp-16 xl:h-[572px] xl:grid-cols-[850px_1fr] ${k % 2 ? "lg:[&>div:first-child]:order-2 xl:grid-cols-[1fr_850px]" : ""}`}>
            <div className="relative aspect-[850/500] w-full"><Image src={`/images/${["generated-1.webp", "hr-ivory.jpg", "generated-3.webp", "lehenga-bridal.jpg"][k]}`} alt="" fill sizes="(min-width:1024px) 850px, 100vw" className="object-cover" /></div>
            <div className="flex flex-col gap-sp-16 px-margin py-sp-48 lg:max-w-[558px] lg:px-sp-32 lg:py-0 xl:px-[90px]">
              <span className="text-xl text-accent" aria-hidden>{String(k + 1).padStart(2, "0")}</span>
              <h2 className="text-h2 font-normal uppercase tracking-heading text-brand">{s.title}</h2>
              <p className="max-w-[460px] text-lg leading-body text-ink-2">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

export function RunwaysPage() {
  return (
    <>
      <h1 className="sr-only">Runways</h1>
      {runways.map((r) => (
        <section key={r.title} aria-label={r.title} className="relative h-[520px] md:h-[560px] lg:h-[750px]">
          <VideoBlock src={r.video} poster={r.poster} label={`${r.title} runway film`} className="absolute inset-0" controlsClass="bottom-sp-16 right-sp-16" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-sp-25 bg-black/55 px-margin text-center text-on-dark">
            <h2 className="text-h2 font-normal uppercase tracking-heading">{r.title}</h2>
            <div className="pointer-events-auto flex flex-wrap justify-center gap-sp-10">
              <Button variant="glass" href="/collections/lehengas">View the runway</Button>
              <Button variant="glass" href="/pages/contact">Enquire</Button>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

export function PressPage() {
  return (<><PageTitle>Press</PageTitle><CardGrid cta="Read more" items={press.map((p) => ({ title: p.headline, image: p.image, meta: p.publication, href: p.href }))} /></>);
}
export function AssociationsPage() {
  return (<><PlainBanner image="/images/generated-3.webp" /><PageTitle>Associations</PageTitle><CardGrid cta="Know more" items={associations} /></>);
}
export function SustainabilityPage() {
  return (<><PlainBanner image="/images/generated-1.webp" /><PageTitle>Sustainability</PageTitle><CardGrid cta="Know more" items={sustainability} /></>);
}

export function FaqsPage() {
  return (
    <>
      <PageTitle size={30}>FAQ&apos;s</PageTitle>
      <dl className="flex flex-col gap-[22px] px-sp-16 pb-[80px]">
        {faqs.map(([q, a]) => (<div key={q}><dt className="text-[13px] font-semibold uppercase leading-[14px] tracking-label">{q}</dt><dd className="mt-[6px] text-[13px] leading-[20px] tracking-[0.3px] text-ink-2">{a}</dd></div>))}
      </dl>
    </>
  );
}

export function StoresPage() {
  return (
    <>
      <div className="px-sp-16 pb-[28px] pt-[48px] text-center"><h1 className="text-[22px] font-normal uppercase leading-[28px] tracking-[3px] md:text-[28px] md:tracking-[5px] text-brand">Store location</h1></div>
      <div>
        <iframe title="Map of Wow Vastra stores" src="https://www.google.com/maps?q=Jubilee+Hills+Hyderabad&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 md:h-[420px] lg:h-[690px]" />
      </div>
      <section aria-labelledby="all-stores">
        <h2 id="all-stores" className="px-sp-16 pb-[40px] pt-[56px] text-center text-[24px] font-normal uppercase leading-[24px] tracking-[5px] text-brand">All stores</h2>
        <ul className="grid gap-[12px] bg-[#f6f6f6] px-sp-16 pb-[80px] md:grid-cols-2 lg:grid-cols-3">
          {stores.map((s) => (
            <li key={s.id} className="flex flex-col gap-[12px] bg-surface p-[12px]">
              <div className="relative aspect-[4/3] overflow-hidden"><Image src={s.image} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" /></div>
              <h3 className="text-[8px] uppercase tracking-button text-ink-2">{s.city}</h3>
              <p className="text-[11px] font-bold leading-[14px] text-ink">{s.name}</p>
              <p className="flex gap-sp-10 text-[10px] text-ink-2"><MapPin aria-hidden className="mt-1 size-4 shrink-0" />{s.address}</p>
              <p className="flex gap-sp-10 text-[10px] text-ink-2"><Phone aria-hidden className="mt-1 size-4 shrink-0" /><a href={`tel:${s.phone.replace(/\s/g, "")}`} className="underline">{s.phone}</a></p>
              <p className="flex gap-sp-10 text-[10px] text-ink-2"><Clock aria-hidden className="mt-1 size-4 shrink-0" />{s.hours}</p>
              <div className="mt-sp-10 flex flex-wrap gap-x-sp-20">
                <a href={s.mapsUrl} className="inline-flex min-h-touch items-center gap-sp-5 text-[10px] text-brand hover:underline lg:min-h-[20px]"><MapPin aria-hidden className="size-4" />Find on Google maps</a>
                <Link href="/pages/contact" className="inline-flex min-h-touch items-center gap-sp-5 text-[10px] text-brand hover:underline lg:min-h-[20px]"><CalendarCheck aria-hidden className="size-4" />Book an appointment</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
