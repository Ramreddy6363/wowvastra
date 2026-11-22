import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../cart'
import { Accordion, Button, ProductCard, Heading, img, lehengas } from '../components/ui'

const acc: [string, string][] = [
  ['Product details', 'Hand-embroidered with zardozi, sequins and delicate thread work on silk.'],
  ['Package contents', 'Lehenga, blouse and dupatta.'],
  ['Care', 'Dry clean only. Store folded in the muslin cloth provided.'],
  ['Boutique & shipping', 'Made to order in 8-10 weeks and shipped insured from our Hyderabad atelier.'],
]

export function Product() {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  return (
    <>
      <div className="lg:grid lg:grid-cols-2">
        <img src={img('lehenga-ivory.jpg')} alt="Ivory Embroidered Lehenga Set" className="h-[520px] w-full object-cover md:h-[760px] lg:h-[860px]" />
        <div className="flex flex-col gap-5 px-[var(--mm-margin)] py-[var(--mm-section)] lg:justify-center lg:px-[var(--mm-space-9)]">
          <span className="mm-label text-[var(--mm-grey-dark)]">Couture</span>
          <h1 className="text-[length:var(--mm-fs-h1)] uppercase tracking-[3px] text-[var(--mm-heading)]">Ivory Embroidered Lehenga Set</h1>
          <p className="mm-body">Ivory embroidered lehenga paired with blouse and dupatta, hand finished with zardozi, sequins and delicate thread work.</p>
          <p className="mm-body text-[var(--mm-grey-dark)]">Made to order: 8-10 weeks</p>
          <p className="text-xl">₹2,45,000</p>
          <div className="flex flex-col gap-3">
            <button onClick={() => { add({ id: 'ivory', name: 'Ivory Embroidered Lehenga Set', meta: 'Size M · Made to order', price: 245000, image: 'lehenga-ivory.jpg', qty: 1 }); setAdded(true) }} className="mm-label min-h-11 bg-black tracking-[1.5px] text-white hover:opacity-70">Add to bag</button>
            {added && <p role="status" className="toast mm-body text-center">Added to your bag. <Link to="/bag" className="mm-underline">View bag</Link></p>}
            <Button variant="light" block href="/contact">Enquire now</Button>
          </div>
          <Accordion items={acc} />
        </div>
      </div>
      <section className="mm-section flex flex-col gap-8">
        <Heading title="You may also like" />
        <div className="grid grid-cols-2 gap-[var(--mm-gutter)] lg:grid-cols-4">
          {lehengas.slice(1, 5).map(([n, f]) => <ProductCard key={n} name={n} image={f} />)}
        </div>
      </section>
    </>
  )
}
