import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../../features/cart/StoreContext'

function LeafMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="brand-mark"><path d="M20.5 3.8C11.4 3.3 5 6.1 4 12.2c-.6 3.7 2.1 6.8 5.5 6.8 6.3 0 9.8-7.2 11-15.2Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M4.8 19.1c2.4-4.1 5.8-7.4 10.1-9.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
}

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.7" stroke="currentColor" strokeWidth="2.3"/><path d="m16 16 4.4 4.4" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"/></svg>
}

function AccountIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="7.4" r="3.2" stroke="currentColor" strokeWidth="2.2"/><path d="M4.5 20c.5-4 3.1-6 7.5-6s7 2 7.5 6H4.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/></svg>
}

function BagIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5.2 8.2h13.6l1 12H4.2l1-12Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M9 9V6.8a3 3 0 0 1 6 0V9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Account', to: '/account' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount } = useStore()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Verdant Room home">
          <LeafMark />
          <span>Verdant Room</span>
        </Link>

        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenuOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="icon-link search-link" to="/shop" aria-label="Search plants"><SearchIcon /></Link>
          <Link className="icon-link account-link" to="/account" aria-label="Account"><AccountIcon /></Link>
          <Link className="icon-link bag-link" to="/cart" aria-label={`Shopping bag, ${cartCount} items`}><BagIcon /><span className="bag-count">{cartCount}</span></Link>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
