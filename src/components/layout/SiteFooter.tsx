import { Link } from 'react-router-dom'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Care', to: '/about' },
  { label: 'Bag', to: '/cart' },
  { label: 'Account', to: '/account' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand footer-brand" to="/">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="brand-mark"><path d="M20.5 3.8C11.4 3.3 5 6.1 4 12.2c-.6 3.7 2.1 6.8 5.5 6.8 6.3 0 9.8-7.2 11-15.2Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M4.8 19.1c2.4-4.1 5.8-7.4 10.1-9.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        <span>Verdant Room</span>
      </Link>
      <nav className="footer-nav" aria-label="Footer navigation">
        {footerLinks.map((item) => <Link key={item.to + item.label} to={item.to}>{item.label}</Link>)}
      </nav>
      <p className="copyright">© Verdant Room</p>
    </footer>
  )
}
