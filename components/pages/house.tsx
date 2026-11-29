import Image from "next/image";
import { HouseTabs, PageTitle, PlainBanner } from "./shared";

const copy = {
  "about-the-house": {
    banner: "/images/generated-3.webp", photoA: "/images/generated-2.webp", photoB: "/images/hr-ivory.jpg", altA: "", 
    left: "At its foundation lies an enduring commitment to the excellence of Indian craftsmanship. Across ateliers and artisan communities, generations of master craftsmen bring each creation to life through techniques passed down through centuries.",
    top: ["Founded in 2005, the House stands at the intersection of couture, craftsmanship and culture.", "Conceived as a vision to celebrate Indian artistry through a contemporary lens, the House has evolved into one of the country's foremost luxury names, encompassing Couture, Bridal, Menswear, Ready-to-Wear and High Jewellery."],
    bottom: "Today, the House represents an evolving vision of India on the global stage, where tradition and innovation exist in constant dialogue.",
  },
  "our-founder": {
    banner: "/images/generated-1.webp", photoA: "/images/founder-smrutha-portrait.webp", photoB: "/images/hr-sage.jpg", altA: "Smrutha Santhosh, founder of Wow Vastra",
    left: "Smrutha Santhosh is the founder of Wow Vastra, a House built on the idea that dressing the whole family should feel as special as the occasion itself.",
    top: ["From the first collection, the House has championed Indian weaves, hand embroidery and the artisans who keep them alive."],
    bottom: "Today Wow Vastra spans couture, bridal, menswear, kidswear and ready-to-wear — one House, the complete look.",
  },
} as const;

export function HousePage({ slug }: { slug: "about-the-house" | "our-founder" }) {
  const c = copy[slug];
  const t = "text-[10px] leading-[16px] text-ink-2";
  return (
    <>
      <h1 className="sr-only">{slug === "our-founder" ? "Our Founder" : "About the House"}</h1>
      <PlainBanner image={c.banner} />
      <HouseTabs current={slug} />
      <div className="px-sp-16 pb-[60px] pt-[16px] lg:px-[30px]">
        <div className="grid gap-sp-32 bg-[#f0f0f0] p-sp-20 md:p-sp-32 lg:grid-cols-2 lg:gap-[48px] lg:p-[64px]">
          <div className="flex flex-col gap-[28px]">
            <div className="relative aspect-[602/560] overflow-hidden"><Image src={c.photoA} alt={c.altA} fill sizes="(min-width:1024px) 42vw, 90vw" className="object-cover" /></div>
            <p className={t}>{c.left}</p>
          </div>
          <div className="flex flex-col gap-[28px]">
            {c.top.map((x) => <p key={x} className={t}>{x}</p>)}
            <div className="relative aspect-[602/460] overflow-hidden"><Image src={c.photoB} alt="" fill sizes="(min-width:1024px) 42vw, 90vw" className="object-cover" /></div>
            <p className={t}>{c.bottom}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export function StubTab({ slug, title }: { slug: string; title: string }) {
  return (
    <>
      <PageTitle>{title}</PageTitle>
      <HouseTabs current={slug} />
      {/* TODO(content): write this page. */}
      <p className="px-margin py-sp-96 text-center text-md text-ink-2">Content for this page is coming soon.</p>
    </>
  );
}
