import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import { Button, PageTitle, ProductCard, lehengas } from '../components/ui'

export function Category() {
  return (
    <>
      <PageTitle title="Lehengas" />
      <div className="flex items-center justify-between px-[var(--mm-margin)] py-3 text-[13px] uppercase tracking-[1px]">
        <button className="flex items-center gap-2 hover:opacity-70"><SlidersHorizontal size={18} strokeWidth={1.5} />Filter</button>
        <button className="flex items-center gap-1.5 hover:opacity-70">Sort by<ChevronDown size={16} strokeWidth={1.5} /></button>
      </div>
      <div className="grid grid-cols-2 gap-x-[var(--mm-gutter)] gap-y-8 px-[var(--mm-margin)] pb-[var(--mm-section)] pt-6 md:grid-cols-3 lg:grid-cols-4">
        {lehengas.map(([n, f]) => <ProductCard key={n} name={n} image={f} />)}
      </div>
      <div className="mx-auto mb-[var(--mm-section)] w-[calc(100%-2*var(--mm-margin))] max-w-[320px]"><Button variant="primary" block>Load more</Button></div>
    </>
  )
}
