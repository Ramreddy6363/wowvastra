import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/shop/ProductDetails";
import { ProductCard } from "@/components/ui/ProductCard";
import { Breadcrumb } from "@/components/ui/small";
import { products } from "@/content/products";
import { storefront } from "@/lib/storefront";

export function generateStaticParams() { return products.map((p) => ({ handle: p.handle })); }

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const p = await storefront.getProduct(handle);
  return p ? { title: p.name, description: p.description, alternates: { canonical: `/products/${handle}` }, openGraph: { images: [p.image] } } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[handle]">) {
  const { handle } = await params;
  const p = await storefront.getProduct(handle);
  if (!p) notFound();
  const more = await storefront.related(handle, 4);
  const gallery = [p.image, ...(p.images ?? [])];
  const ld = [
    { "@context": "https://schema.org", "@type": "Product", name: p.name, image: [p.image], description: p.description, brand: { "@type": "Brand", name: "Wow Vastra" }, ...(p.price ? { offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: p.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock" } } : {}) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "/" }, { "@type": "ListItem", position: 2, name: p.category, item: "/collections/lehengas" }, { "@type": "ListItem", position: 3, name: p.name }] },
  ];
  return (
    <div className="px-margin py-sp-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: p.category, href: "/collections/lehengas" }, { label: p.name }]} />
      <div className="mt-sp-20 grid grid-cols-[minmax(0,1fr)] gap-sp-32 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-sp-64">
        <div className="flex flex-col gap-gutter">
          {gallery.map((src, k) => (
            <div key={src + k} className="relative aspect-[695/1053] w-full overflow-hidden rounded-[12px] bg-surface-muted"><Image src={src} alt={`${p.name}, view ${k + 1}`} fill priority={k === 0} sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>
          ))}
        </div>
        <div className="lg:sticky lg:top-sp-32 lg:self-start"><ProductDetails product={p} /></div>
      </div>
      <section aria-labelledby="ymal" className="mt-sp-96">
        <h2 id="ymal" className="mb-sp-32 text-center text-h2 font-normal uppercase tracking-heading text-brand">You may also like</h2>
        <ul className="grid grid-cols-2 gap-gutter md:grid-cols-4">{more.map((m) => <li key={m.id}><ProductCard product={m} /></li>)}</ul>
      </section>
      <section aria-labelledby="rv" className="mt-sp-64">
        <h2 id="rv" className="mb-sp-20 text-center text-h2 font-normal uppercase tracking-heading text-brand">Recently viewed</h2>
        <p className="text-center text-md text-ink-2">No products found</p>
      </section>
    </div>
  );
}
