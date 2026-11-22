import { useState } from 'react'
import { FaFacebookF, FaInstagram, FaPinterestP, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'

const cols = [
  ['The Company', ['About Us', 'Press', 'Sustainability', 'Couture Process', 'Runways', 'Associations', 'Careers']],
  ['Need Help', ['Contact Us', 'Store Location', 'Shipping', 'FAQ’s', 'Track Order', 'Profile']],
  ['Legal', ['Privacy & Cookies', 'Fees And Payment', 'Terms And Conditions']],
] as const
const to: Record<string, string> = { 'About Us': '/about', 'Contact Us': '/contact', 'Store Location': '/stores', 'Track Order': '/track', 'Couture Process': '/' }
const socials = [[FaInstagram, 'Instagram'], [FaFacebookF, 'Facebook'], [FaYoutube, 'YouTube'], [FaPinterestP, 'Pinterest']] as const
const head = 'mb-4 text-[13px] font-semibold uppercase tracking-[2px] text-[var(--mm-brown)]'
const link = 'text-[15px] text-[var(--mm-grey-dark)] hover:opacity-70'

export function Footer() {
  const [done, setDone] = useState(false)
  return (
    <footer className="border-t border-[var(--mm-line)] bg-[var(--mm-cream)]">
      <div className="mm-section flex flex-col items-center gap-4 text-center">
        <h2 className="mm-h2 text-[var(--mm-brown)]">Join the Wow Vastra World</h2>
        <p className="mm-body max-w-[560px] text-[var(--mm-grey-dark)]">Sign up for exclusive updates, couture previews and launch events.</p>
        <form className="mt-4 flex w-full max-w-[600px] flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <input type="email" required aria-label="Email address" placeholder="Your email address" className="h-[52px] flex-1 bg-white px-5 text-sm text-[var(--mm-brown)] placeholder:text-[#3D352E99]" />
          <button className="h-[52px] bg-black px-10 text-xs uppercase tracking-[1.5px] text-white hover:opacity-70 sm:w-[170px]">Sign up</button>
        </form>
        {done && <p role="status" className="toast mm-body text-[var(--mm-accent)]">Thank you — you’re on the list.</p>}
        <label className="mt-1 flex items-center gap-2 text-[13px] text-[var(--mm-grey-dark)]">
          <input type="checkbox" required className="size-[14px]" /> I agree to the Terms and conditions
        </label>
      </div>

      <div className="mx-[var(--mm-margin)] grid gap-10 border-t border-[var(--mm-line)] py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <Logo className="size-[110px] lg:size-[150px]" />
          <p className="max-w-[260px] text-sm text-[var(--mm-grey-dark)]">Couture, bridal and menswear for every celebration.</p>
          <div className="flex gap-3">
            {socials.map(([I, l]) => (
              <a key={l} href="#" aria-label={l} className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--mm-line-strong)] text-[var(--mm-brown)] hover:opacity-70"><I size={16} /></a>
            ))}
          </div>
        </div>
        {cols.map(([t, items]) => (
          <div key={t}>
            <h3 className={head}>{t}</h3>
            <ul className="flex flex-col gap-3">{items.map((i) => <li key={i}><Link to={to[i] ?? '/'} className={link}>{i}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <h3 className={head}>Visit Us</h3>
          <p className="mb-2 text-[15px] text-[var(--mm-brown)]">Hyderabad Flagship</p>
          <p className="mb-2 max-w-[220px] text-[15px] text-[var(--mm-grey-dark)]">Jubilee Hills, Road No. 36, Hyderabad</p>
          <p className="mb-5 text-[15px] text-[var(--mm-grey-dark)]">11AM – 7PM</p>
          <Link to="/stores" className="mm-label mm-underline text-[13px] hover:opacity-70">Find a store</Link>
        </div>
      </div>

      <div className="flex min-h-[90px] flex-col items-center justify-between gap-2 bg-[var(--mm-brown)] px-[var(--mm-margin)] py-5 text-[13px] text-[var(--mm-cream)] sm:flex-row">
        <span>© 2025 Wow Vastra. All rights reserved.</span>
        <span>INR  ·  English</span>
      </div>
    </footer>
  )
}
