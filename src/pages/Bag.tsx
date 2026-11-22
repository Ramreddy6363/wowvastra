import { Link } from 'react-router-dom'
import { useCart } from '../cart'
import { Button, PageTitle, img, inr } from '../components/ui'

export function Summary() {
  const { total } = useCart()
  const row = 'flex justify-between text-[15px]'
  return (
    <div className="flex flex-col gap-3">
      <h2 className="mm-label mb-2">Order summary</h2>
      <div className={row}><span>Subtotal</span><span>{inr(total)}</span></div>
      <div className={row}><span>Shipping</span><span>Complimentary</span></div>
      <div className={row}><span>Taxes</span><span>Included</span></div>
      <div className={`${row} mt-2 border-t border-[var(--mm-line)] pt-4 font-medium uppercase tracking-[1px]`}><span>Total</span><span>{inr(total)}</span></div>
    </div>
  )
}

export function Bag() {
  const { items, count, setQty, remove } = useCart()
  return (
    <>
      <PageTitle title="Shopping bag" sub={`${count} item${count === 1 ? '' : 's'}`} />
      <div className="mx-auto grid max-w-[1100px] gap-10 px-[var(--mm-margin)] pb-[var(--mm-section)] lg:grid-cols-[1.6fr_1fr]">
        <ul className="flex flex-col gap-6">
          {items.map((it) => (
            <li key={it.id} className="flex gap-4 border-b border-[var(--mm-line)] pb-6">
              <img src={img(it.image)} alt={it.name} className="aspect-[2/3] w-[110px] object-cover md:w-[160px]" />
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div><p className="text-[length:var(--mm-fs-body-lg)]">{it.name}</p><p className="mm-body text-[var(--mm-grey-dark)]">{it.meta}</p></div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex items-center border border-[var(--mm-line-strong)]">
                    <button aria-label="Decrease" onClick={() => setQty(it.id, -1)} className="size-11 hover:opacity-70">−</button>
                    <span className="w-6 text-center">{it.qty}</span>
                    <button aria-label="Increase" onClick={() => setQty(it.id, 1)} className="size-11 hover:opacity-70">+</button>
                  </div>
                  <button onClick={() => remove(it.id)} className="mm-label mm-underline hover:opacity-70">Remove</button>
                  <span className="md:ml-auto">{inr(it.price * it.qty)}</span>
                </div>
              </div>
            </li>
          ))}
          {!items.length && <li className="mm-body">Your bag is empty. <Link to="/category" className="mm-underline">Continue shopping</Link></li>}
        </ul>
        <aside className="flex flex-col gap-5 self-start bg-white p-6">
          <Summary />
          {items.length > 0 && <Link to="/checkout" className="mm-label inline-flex min-h-11 w-full items-center justify-center bg-black text-white hover:opacity-70">Checkout</Link>}
          <Button variant="light" block href="/category">Continue shopping</Button>
        </aside>
      </div>
    </>
  )
}
