import { Button, img, inr } from '../components/ui'
import { useCart } from '../cart'

export function Confirmation() {
  const { items, total } = useCart()
  return (
    <div className="mx-auto flex max-w-[640px] flex-col gap-6 px-[var(--mm-margin)] py-[var(--mm-section)] text-center">
      <h1 className="text-[length:var(--mm-fs-h1)] uppercase tracking-[3px]">Thank you</h1>
      <p className="mm-body">Your order WV-20481 is confirmed. A confirmation has been sent to your email.</p>
      <ul className="flex flex-col gap-4 text-left">
        {items.map((it) => (
          <li key={it.id} className="flex gap-4"><img src={img(it.image)} alt="" className="aspect-[2/3] w-20 object-cover" />
            <div className="flex-1"><p>{it.name}</p><p className="mm-body text-[var(--mm-grey-dark)]">{it.meta}</p></div><span>{inr(it.price * it.qty)}</span></li>
        ))}
      </ul>
      <div className="flex justify-between border-t border-[var(--mm-line)] pt-4"><span>Estimated delivery</span><span>5–7 business days</span></div>
      <div className="flex justify-between font-medium uppercase tracking-[1px]"><span>Total</span><span>{inr(total)}</span></div>
      <Button variant="primary" block href="/track">Track order</Button>
      <Button variant="light" block href="/category">Continue shopping</Button>
    </div>
  )
}
