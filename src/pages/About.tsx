import { useState } from 'react'
import { img } from '../components/ui'

const tabs = ['About the house', 'Our founder', 'Our philosophy', 'Our timeline', 'Recognition']

export function About() {
  const [tab, setTab] = useState(0)
  return (
    <>
      <h1 className="sr-only">About the house</h1>
      <img src={img('lehenga-bridal.jpg')} alt="" className="h-[220px] w-full object-cover md:h-[340px]" />
      <div role="tablist" className="flex gap-8 overflow-x-auto border-b border-[var(--mm-line)] px-[var(--mm-margin)] lg:justify-center">
        {tabs.map((t, i) => (
          <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`mm-label min-h-12 shrink-0 border-b-2 ${tab === i ? 'border-[var(--mm-brown)]' : 'border-transparent text-[var(--mm-grey)]'} hover:opacity-70`}>{t}</button>
        ))}
      </div>
      {tab === 0 ? (
        <section className="mm-section mx-auto flex max-w-[900px] flex-col gap-8">
          <p className="text-center text-[length:var(--mm-fs-h3)] leading-relaxed">Founded in 2005, the House of Wow Vastra stands at the intersection of couture, craftsmanship and culture.</p>
          <img src={img('p-couple.webp')} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <p className="mm-body">Conceived as a vision to celebrate Indian artistry through a contemporary lens, the House has evolved into a luxury maison encompassing Couture, Bridal, Menswear, Ready-to-Wear and High Jewellery.</p>
          <img src={img('p-father-son.webp')} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <p className="mm-body">At its foundation lies an enduring commitment to the excellence of Indian craftsmanship. Across ateliers and artisan communities, generations of master craftsmen bring each creation to life through techniques passed down through centuries.</p>
          <p className="mm-body">Today, the House represents an evolving vision of India on the global stage, where tradition and innovation exist in constant dialogue.</p>
        </section>
      ) : <p className="mm-section text-center text-[var(--mm-grey-dark)]">Coming soon.</p>}
    </>
  )
}
