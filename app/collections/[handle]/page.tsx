import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { collections } from "@/content/products";
import { storefront } from "@/lib/storefront";

export function generateStaticParams() { return collections.map((c) => ({ handle: c.handle })); }

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const data = await storefront.getCollection(handle);
  return data ? { title: data.collection.title, alternates: { canonical: `/collections/${handle}` } } : {};
}

export default async function CollectionPage({ params }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  const data = await storefront.getCollection(handle);
  if (!data) notFound();
  return (
    <>
      <h1 className="px-sp-16 pb-[32px] pt-[48px] text-center text-[22px] font-normal uppercase leading-[30px] tracking-[3px] md:text-[30px] md:tracking-[5px] text-brand">{data.collection.title}</h1>
      <ProductGrid products={data.products} />
    </>
  );
}
