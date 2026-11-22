import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { CartProvider } from './cart'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Logo } from './components/Logo'
import { Home } from './components/Home'
import { About } from './pages/About'
import { Bag } from './pages/Bag'
import { Category } from './pages/Category'
import { Checkout } from './pages/Checkout'
import { Confirmation } from './pages/Confirmation'
import { Contact } from './pages/Contact'
import { Product } from './pages/Product'
import { Stores } from './pages/Stores'
import { Tracking } from './pages/Tracking'

function Shell() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  if (pathname === '/checkout')
    return (
      <>
        <header className="flex h-[88px] items-center justify-between px-[var(--mm-margin)]">
          <Link to="/bag" className="mm-label hover:opacity-70">← Bag</Link>
          <Link to="/" aria-label="Wow Vastra home"><Logo className="size-[64px]" /></Link>
          <span className="w-12" />
        </header>
        <Checkout />
      </>
    )
  return (
    <>
      <Header overlay={pathname === '/'} />
      <main key={pathname} className="page-in">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/product" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/stores" element={<Stores />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/track" element={<Tracking />} />
          <Route path="*" element={<p className="mm-section text-center">Page not found.</p>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return <BrowserRouter><CartProvider><Shell /></CartProvider></BrowserRouter>
}
