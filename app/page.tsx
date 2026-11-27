import type { Metadata } from "next";
import { HeroSlider } from "@/components/home/HeroSlider";
import { Curated, Quote, JewelleryCategories, InWV, Founder } from "@/components/home/sections";
import { HighJewellery, Luminous, VowsSlider, Becoming, CoutureProcess } from "@/components/home/interactive";

export const metadata: Metadata = { title: "Wow Vastra — The Complete Look", description: "Couture, bridal, menswear, kidswear and ready-to-wear from Wow Vastra.", alternates: { canonical: "/" } };

const org = { "@context": "https://schema.org", "@type": "Organization", name: "Wow Vastra", url: "https://www.wowvastra.com", founder: { "@type": "Person", name: "Smrutha Santhosh" } };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <HeroSlider />
      <Curated />
      <Quote />
      <JewelleryCategories />
      <HighJewellery />
      <Luminous />
      <VowsSlider />
      <InWV />
      <Becoming />
      <CoutureProcess />
      <Founder />
    </>
  );
}
