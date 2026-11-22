import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useCart } from '../cart'
import { Logo } from './Logo'
import { lehengas } from './ui'

const tabs = ['Couture', 'Jewellery', 'Accessories']
const routes: Record<string, string> = { 'Virtual Try On': '/product', 'New Arrivals': '/category', Women: '/category', Men: '/category', Collections: '/category', Jewellery: '/category', Muses: '/category', Vows: '/category', Runways: '/category', 'About Us': '/about' }
const nav = Object.keys(routes)

const iconBtn = 'relative inline-flex size-11 items-center justify-center hover:opacity-70'

function Search_({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const go = useNavigate()
  const hits = q.trim() ? lehengas.filter(([n]) => n.toLowerCase().includes(q.toLowerCase())) : []
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div role="dialog" aria-modal="true" aria-label="Search" className="page-in fixed inset-0 z-50 overflow-y-auto bg-[var(--mm-cream)] px-[var(--mm-margin)] text-[var(--mm-brown)]">
      <div className="mx-auto flex max-w-[720px] flex-col gap-6 pt-6">
        <div className="flex items-center gap-3 border-b border-[var(--mm-line-strong)]">
          <Search size={20} strokeWidth={1.5} />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && hits[0] && (go('/product'), onClose())} placeholder="Search lehengas, sarees…" className="h-14 flex-1 bg-transparent text-lg outline-none placeholder:text-[#3D352E99]" />
          <button aria-label="Close search" onClick={onClose} className="size-11 hover:opacity-70"><X size={22} strokeWidth={1.5} /></button>
        </div>
        <ul className="flex flex-col">
          {hits.map(([n, f]) => (
            <li key={n}><Link to="/product" onClick={onClose} className="flex items-center gap-4 border-b border-[var(--mm-line)] py-3 hover:opacity-70"><img src={`/images/${f}`} alt="" className="size-14 object-cover" /><span>{n}</span></Link></li>
          ))}
          {q.trim() && !hits.length && <li className="mm-body">No results for “{q}”.</li>}
        </ul>
      </div>
    </div>
  )
}

export function Header({ overlay }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(false)
  const { count } = useCart()
  const bag = (
    <Link to="/bag" aria-label={`Bag, ${count} items`} className={iconBtn}>
      <ShoppingBag size={20} strokeWidth={1.5} />
      {count > 0 && <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-[var(--mm-accent)] text-[10px] text-white">{count}</span>}
    </Link>
  )
  const icons = (
    <>
      <Link to="/category" aria-label="Wishlist" className={iconBtn}><Heart size={20} strokeWidth={1.5} /></Link>
      <Link to="/track" aria-label="Account and order tracking" className={iconBtn}><User size={20} strokeWidth={1.5} /></Link>
      {bag}
    </>
  )
  const searchBtn = <button aria-label="Search" onClick={() => setSearch(true)} className={iconBtn}><Search size={20} strokeWidth={1.5} /></button>
  return (
    <>
      <header className={`relative z-20 flex h-[var(--mm-header-h)] items-center justify-between bg-[var(--mm-cream)] px-[calc(var(--mm-margin)-12px)] text-[var(--mm-brown)] lg:block lg:px-10 ${overlay ? 'lg:absolute lg:inset-x-0 lg:top-0 lg:bg-transparent lg:text-white' : ''}`}>
        <div className="flex items-center lg:hidden">
          <button aria-label="Menu" className={iconBtn} onClick={() => setOpen(true)}><Menu size={22} strokeWidth={1.5} /></button>
          {searchBtn}
        </div>
        <Link to="/" aria-label="Wow Vastra home" className={`absolute left-1/2 top-0 -translate-x-1/2 transition-transform duration-500 hover:scale-105 max-lg:top-1/2 max-lg:-translate-y-1/2 lg:-top-[5px] lg:flex lg:size-[130px] lg:items-center lg:justify-center lg:rounded-full ${overlay ? 'lg:bg-black/70' : ''}`}>
          <Logo className="size-[60px] md:size-[72px] lg:size-[112px]" />
        </Link>
        <div className="flex items-center lg:hidden">{icons}</div>

        <div className="hidden h-[80px] items-start justify-between lg:flex">
          <ul className="flex gap-9 pt-[30px]">
            {tabs.map((t, i) => (
              <li key={t}><Link to="/category" className={`inline-block px-4 py-2 text-sm uppercase tracking-[1px] hover:opacity-70 ${i ? (overlay ? 'text-[#C9C9C9]' : 'text-[var(--mm-grey-dark)]') : overlay ? 'bg-white/20' : 'bg-[var(--mm-brown)] text-white'}`}>{t}</Link></li>
            ))}
          </ul>
          <div className="flex items-center pt-[20px]">{searchBtn}{icons}</div>
        </div>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="mt-[41px] flex justify-center gap-[clamp(20px,2.6vw,40px)]">
            {nav.map((n) => (
              <li key={n} className="group relative">
                <Link to={routes[n]} className={`text-sm uppercase tracking-[1px] ${n === 'Virtual Try On' ? 'text-[#E3B866]' : ''}`}>{n}<span className="mt-1 block h-px w-0 bg-current transition-all duration-500 group-hover:w-full" /></Link>
                {n === 'Virtual Try On' && <span className="absolute -left-11 top-[-1px] bg-[#E3B866]/40 px-1.5 text-[10px] tracking-[1px] text-[#E3B866]">NEW</span>}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {search && <Search_ onClose={() => setSearch(false)} />}
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="page-in fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--mm-cream)] px-[var(--mm-margin)] pb-10 text-[var(--mm-brown)] lg:hidden">
          <div className="flex h-[var(--mm-header-h)] items-center justify-between">
            <button aria-label="Close menu" className={`${iconBtn} -ml-3`} onClick={() => setOpen(false)}><X size={22} strokeWidth={1.5} /></button>
            <Logo className="size-[60px]" />
            <span className="size-11" />
          </div>
          <ul className="flex gap-6 border-b border-[var(--mm-line)] py-4">
            {tabs.map((t, i) => <li key={t}><Link to="/category" onClick={() => setOpen(false)} className={`mm-label ${i ? 'text-[var(--mm-grey)]' : 'font-medium'}`}>{t}</Link></li>)}
          </ul>
          <ul>
            {nav.map((n) => (
              <li key={n} className="border-b border-[var(--mm-line)]"><Link to={routes[n]} onClick={() => setOpen(false)} className="flex min-h-14 items-center text-[15px] uppercase tracking-[2px]">{n}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
