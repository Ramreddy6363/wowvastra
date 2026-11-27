import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { HousePage, StubTab } from "@/components/pages/house";
import { AssociationsPage, CouturePage, FaqsPage, PressPage, RunwaysPage, StoresPage, SustainabilityPage } from "@/components/pages/misc";
import { ContactForm } from "@/components/pages/ContactForm";
import { PageTitle } from "@/components/pages/shared";
import { PlaceholderLegal, TermsPage } from "@/components/pages/Legal";

const pages: Record<string, { title: string; node: ReactNode }> = {
  "about-the-house": { title: "About the House", node: <HousePage slug="about-the-house" /> },
  "our-founder": { title: "Our Founder", node: <HousePage slug="our-founder" /> },
  "our-philosophy": { title: "Our Philosophy", node: <StubTab slug="our-philosophy" title="Our Philosophy" /> },
  "our-timeline": { title: "Our Timeline", node: <StubTab slug="our-timeline" title="Our Timeline" /> },
  recognition: { title: "Recognition", node: <StubTab slug="recognition" title="Recognition" /> },
  "couture-process": { title: "Couture Process", node: <CouturePage /> },
  runways: { title: "Runways", node: <RunwaysPage /> },
  press: { title: "Press", node: <PressPage /> },
  associations: { title: "Associations", node: <AssociationsPage /> },
  sustainability: { title: "Sustainability", node: <SustainabilityPage /> },
  contact: { title: "Contact", node: (<><PageTitle size={30} sub="Discover tradition with WV. Need assistance? Our team is here for you.">Let&apos;s connect</PageTitle><ContactForm /></>) },
  "store-location": { title: "Store Location", node: <StoresPage /> },
  faqs: { title: "FAQs", node: <FaqsPage /> },
  "terms-and-condition": { title: "Terms and Conditions", node: <TermsPage /> },
  privacy: { title: "Privacy & Cookies", node: <PlaceholderLegal title="Privacy & Cookies" /> },
  "fees-and-payment": { title: "Fees and Payment", node: <PlaceholderLegal title="Fees and Payment" /> },
  "delivery-and-shipping": { title: "Delivery and Shipping Policy", node: <PlaceholderLegal title="Delivery and Shipping Policy" /> },
};

export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }

export async function generateMetadata({ params }: PageProps<"/pages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug];
  return p ? { title: p.title, alternates: { canonical: `/pages/${slug}` } } : {};
}

export default async function ContentPage({ params }: PageProps<"/pages/[slug]">) {
  const { slug } = await params;
  const p = pages[slug];
  if (!p) notFound();
  return <>{p.node}</>;
}
