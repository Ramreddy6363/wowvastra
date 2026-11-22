import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Item = { id: string; name: string; meta: string; price: number; image: string; qty: number }
const seed: Item[] = [
  { id: 'ivory', name: 'Ivory Embroidered Lehenga Set', meta: 'Size M · Made to order', price: 245000, image: 'lehenga-ivory.jpg', qty: 1 },
  { id: 'sage', name: 'Sage Sequin Saree', meta: 'Size Free · Ready to ship', price: 96000, image: 'saree-sage.jpg', qty: 1 },
]
type Cart = { items: Item[]; count: number; total: number; add: (i: Item) => void; setQty: (id: string, d: number) => void; remove: (id: string) => void }
const Ctx = createContext<Cart>(null!)
export const useCart = () => useContext(Ctx)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>(() => {
    try { return JSON.parse(localStorage.getItem('wv-bag') ?? '') as Item[] } catch { return seed }
  })
  useEffect(() => { localStorage.setItem('wv-bag', JSON.stringify(items)) }, [items])
  const value: Cart = {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + i.qty * i.price, 0),
    add: (i) => setItems((s) => (s.some((x) => x.id === i.id) ? s.map((x) => (x.id === i.id ? { ...x, qty: x.qty + 1 } : x)) : [...s, i])),
    setQty: (id, d) => setItems((s) => s.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x))),
    remove: (id) => setItems((s) => s.filter((x) => x.id !== id)),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
