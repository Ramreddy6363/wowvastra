import { Button, Heading, PageTitle, img } from '../components/ui'

const stores = [
  ['Hyderabad Flagship', 'Jubilee Hills, Road No. 36, Hyderabad', '99877 19978', '11AM - 7PM', 'lehenga-ivory.jpg'],
  ['Mumbai', 'Linking Road, Bandra West, Mumbai', '98339 46835', '11AM - 7PM', 'lehenga-red.jpg'],
  ['Delhi', 'Khan Market, New Delhi', '88504 87686', '11AM - 10PM', 'lehenga-green.jpg'],
  ['Bengaluru', 'Indiranagar, 100 Feet Road, Bengaluru', '98339 46835', '11AM - 8PM', 'lehenga-lilac.jpg'],
]

export function Stores() {
  return (
    <>
      <PageTitle title="Store location" />
      <img src={img('hero-arch.jpg')} alt="" className="h-[220px] w-full object-cover md:h-[340px]" />
      <section className="mm-section flex flex-col gap-8">
        <Heading title="All stores" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stores.map(([n, a, p, h, f]) => (
            <article key={n} className="flex flex-col gap-3">
              <img src={img(f)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <h3 className="mt-2 text-[15px] font-medium uppercase tracking-[3px]">{n}</h3>
              <p className="mm-body">{a}</p>
              <a href={`tel:${p.replace(/\s/g, '')}`} className="mm-body hover:opacity-70">{p}</a>
              <p className="mm-body text-[var(--mm-grey-dark)]">{h}</p>
              <a href={`https://www.google.com/maps/search/${encodeURIComponent(a)}`} target="_blank" rel="noreferrer" className="mm-label mm-underline hover:opacity-70">Find on Google maps</a>
              <Button variant="primary" href="/contact">Book an appointment</Button>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
