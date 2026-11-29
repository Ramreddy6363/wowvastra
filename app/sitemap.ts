import type { MetadataRoute } from "next";
import { collections, products } from "@/content/products";

const base = "https://www.wowvastra.com";
const pages = ["about-the-house", "our-founder", "our-philosophy", "our-timeline", "recognition", "couture-process", "runways", "press", "associations", "sustainability", "contact", "store-location", "faqs", "terms-and-condition", "privacy", "fees-and-payment", "delivery-and-shipping"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/` },
    ...collections.map((c) => ({ url: `${base}/collections/${c.handle}` })),
    ...products.map((p) => ({ url: `${base}/products/${p.handle}` })),
    ...pages.map((p) => ({ url: `${base}/pages/${p}` })),
  ];
}
