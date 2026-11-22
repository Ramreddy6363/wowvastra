import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../cart'
import { Field, inr } from '../components/ui'
import { Summary } from './Bag'

const h = 'mm-label mb-1 mt-4 text-[var(--mm-heading)]'

export function Checkout() {
  const nav = useNavigate()
  const { total, items } = useCart()
  const [show, setShow] = useState(false)
  const [ship, setShip] = useState(0)
  return (
    <div className="mx-auto max-w-[1100px] px-[var(--mm-margin)] pb-[var(--mm-section)] lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <button onClick={() => setShow(!show)} className="mm-label -mx-[var(--mm-margin)] mb-6 flex min-h-12 w-[calc(100%+2*var(--mm-margin))] items-center justify-between bg-[var(--mm-panel)] px-[var(--mm-margin)] lg:hidden">
        {show ? 'Hide' : 'Show'} order summary<span>{inr(total)}</span>
      </button>
      {show && <div className="mb-8 lg:hidden"><Summary /></div>}
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (items.length) nav('/confirmation') }}>
        <h2 className={h}>Contact</h2>
        <Field label="Email" type="email" placeholder="Enter your email" />
        <h2 className={h}>Delivery</h2>
        <div className="grid gap-4 sm:grid-cols-2"><Field label="First name" placeholder="First name" /><Field label="Last name" placeholder="Last name" /></div>
        <Field label="Address" placeholder="Street address, apartment" />
        <div className="grid gap-4 sm:grid-cols-2"><Field label="City" placeholder="City" /><Field label="PIN code" placeholder="PIN code" /></div>
        <Field label="State" options={['Telangana', 'Maharashtra', 'Delhi', 'Karnataka']} />
        <Field label="Phone" type="tel" placeholder="Mobile number" />
        <h2 className={h}>Shipping method</h2>
        {[['Complimentary Insured Delivery', '5–7 business days', 'Free'], ['Express Delivery', '2–3 business days', '₹2,500']].map(([n, d, p], i) => (
          <label key={n} className="flex cursor-pointer items-center gap-3 border border-[var(--mm-line-strong)] bg-white p-4">
            <input type="radio" name="ship" checked={ship === i} onChange={() => setShip(i)} />
            <span className="flex-1"><span className="block text-[15px]">{n}</span><span className="mm-body text-[var(--mm-grey-dark)]">{d}</span></span>{p}
          </label>
        ))}
        <h2 className={h}>Payment</h2>
        <Field label="Card number" placeholder="1234 5678 9012 3456" />
        <div className="grid grid-cols-2 gap-4"><Field label="Expiry" placeholder="MM / YY" /><Field label="CVV" placeholder="123" /></div>
        <button className="mm-label mt-4 min-h-12 bg-black text-white hover:opacity-70">Pay now</button>
        <p className="text-center text-[13px] text-[var(--mm-grey-dark)]">Secure payment · Your details are encrypted.</p>
      </form>
      <aside className="hidden self-start bg-white p-6 lg:block"><Summary /></aside>
    </div>
  )
}
