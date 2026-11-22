import { Field, PageTitle, img } from '../components/ui'

const steps = [['Order placed', '12 Nov · Confirmed', true], ['Design & craft', 'In progress at our atelier', true], ['Quality check', 'Pending', false], ['Dispatched', 'Pending', false]] as const

export function Tracking() {
  return (
    <>
      <PageTitle title="Track your order" />
      <div className="mx-auto flex max-w-[640px] flex-col gap-8 px-[var(--mm-margin)] pb-[var(--mm-section)]">
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <Field label="Order number" defaultValue="WV-20481" />
          <button className="mm-label min-h-11 bg-black text-white hover:opacity-70">Track</button>
        </form>
        <ol className="flex flex-col">
          {steps.map(([t, d, done], i) => (
            <li key={t} className="flex gap-4">
              <div className="flex flex-col items-center"><span className={`mt-1 size-3 rounded-full border ${done ? 'border-[var(--mm-brown)] bg-[var(--mm-brown)]' : 'border-[var(--mm-line-strong)]'}`} />{i < 3 && <span className="w-px flex-1 bg-[var(--mm-line-strong)]" />}</div>
              <div className="pb-6"><p className="mm-label">{t}</p><p className="mm-body text-[var(--mm-grey-dark)]">{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-4"><img src={img('lehenga-ivory.jpg')} alt="" className="aspect-[2/3] w-20 object-cover" /><p>Ivory Embroidered Lehenga Set</p></div>
      </div>
    </>
  )
}
