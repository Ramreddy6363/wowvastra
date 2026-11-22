import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'

export const img = (name: string) => `/images/${name}`

export function Heading({ title, subtitle, className = '' }: { title: string; subtitle?: string; className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-3 text-center ${className}`}>
      <h2 className="mm-h2 text-[var(--mm-heading)]">{title}</h2>
      {subtitle && <p className="mm-body max-w-[700px] text-[var(--mm-brown)]">{subtitle}</p>}
    </div>
  )
}

export function TextLink({ children, light, href = '/category' }: { children: ReactNode; light?: boolean; href?: string }) {
  return (
    <Link to={href} className={`mm-label mm-underline hover:opacity-70 ${light ? 'text-white' : 'text-[var(--mm-brown)]'}`}>
      {children}
    </Link>
  )
}

export function Button({ children, variant = 'light', block, href = '/category' }: { children: ReactNode; variant?: 'light' | 'primary' | 'glass'; block?: boolean; href?: string }) {
  const v = {
    light: 'bg-white text-black',
    primary: 'bg-black text-white',
    glass: 'bg-white/30 text-white backdrop-blur-sm',
  }[variant]
  return (
    <Link to={href} className={`mm-label inline-flex min-h-11 items-center justify-center px-7 tracking-[1.5px] hover:opacity-70 ${v} ${block ? 'w-full' : ''}`}>
      {children}
    </Link>
  )
}

export function CategoryTile({ image, label, ratio = 'aspect-square', to = '/category' }: { image: string; label: string; ratio?: string; to?: string }) {
  return (
    <Link to={to} className="group flex flex-col items-center gap-3 text-center">
      <div className="zoom w-full"><img src={img(image)} alt={label} loading="lazy" className={`w-full object-cover ${ratio}`} /></div>
      <span className="text-[15px] font-medium uppercase tracking-[3px] text-[var(--mm-brown)] max-lg:text-[13px] max-lg:tracking-[2px]">{label}</span>
      <span className="mm-label mm-underline group-hover:opacity-70">Discover</span>
    </Link>
  )
}

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

export function PageTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-[var(--mm-margin)] pb-6 pt-8 text-center lg:pt-10">
      <h1 className="text-[length:var(--mm-fs-h1)] uppercase tracking-[3px] text-[var(--mm-heading)]">{title}</h1>
      {sub && <p className="mm-body max-w-[560px]">{sub}</p>}
    </div>
  )
}

const fieldCls = 'h-[52px] w-full bg-white px-4 text-sm text-[var(--mm-brown)] placeholder:text-[#3D352E99]'
export function Field({ label, type = 'text', placeholder, defaultValue, area, options }: { label: string; type?: string; placeholder?: string; defaultValue?: string; area?: boolean; options?: string[] }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="mm-label text-[var(--mm-brown)]">{label}</span>
      {area ? <textarea rows={5} placeholder={placeholder} className={`${fieldCls} h-auto py-3`} />
        : options ? <select defaultValue="" className={fieldCls}><option value="" disabled>{placeholder ?? 'Select'}</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
        : <input type={type} placeholder={placeholder} defaultValue={defaultValue} className={fieldCls} />}
    </label>
  )
}

export function Accordion({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState(-1)
  return (
    <div className="border-t border-[var(--mm-line)]">
      {items.map(([t, body], i) => (
        <div key={t} className="border-b border-[var(--mm-line)]">
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-[60px] w-full items-center justify-between text-left text-[13px] uppercase tracking-[1.5px] text-[#333]">
            {t}{open === i ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
          </button>
          {open === i && <p className="mm-body pb-5">{body}</p>}
        </div>
      ))}
    </div>
  )
}

export function ProductCard({ name, price = 'Price on request', image, to = '/product' }: { name: string; price?: string; image: string; to?: string }) {
  return (
    <Link to={to} className="group flex flex-col gap-2">
      <div className="zoom"><img src={img(image)} alt={name} loading="lazy" className="aspect-[2/3] w-full object-cover" /></div>
      <span className="text-[length:var(--mm-fs-body-lg)] text-[var(--mm-brown)]">{name}</span>
      <span className="text-[length:var(--mm-fs-small)] uppercase tracking-[1px] text-[var(--mm-grey-dark)]">{price}</span>
    </Link>
  )
}

export const lehengas: [string, string][] = [
  ['Ivory Embroidered Lehenga Set', 'lehenga-ivory.jpg'], ['Pink Ombré Mijwan Lehenga Set', 'lehenga-lilac.jpg'],
  ['Gold Ombré Sequin Lehenga', 'gold-lehenga.webp'], ['Rose Gold Ombré Lehenga Set', 'lehenga-red.jpg'],
  ['Peach Scallop Mijwan Lehenga', 'lehenga-orange.jpg'], ['Silver To Gold Ombré Lehenga', 'lehenga-yellow.jpg'],
  ['Green Ombré Mijwan Lehenga Set', 'lehenga-green.jpg'], ['Rose Gold Fishcut Lehenga', 'lehenga-bridal.jpg'],
]
