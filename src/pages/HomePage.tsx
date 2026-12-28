import { useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { ProductCard } from '../components/products/ProductCard'
import './home.css'

const featuredPlants = products.filter((plant) => plant.id !== 'monstera-deliciosa')
const filters = [
  { label: 'All Plants', value: 'all' },
  { label: 'Best Sellers', value: 'best' },
  { label: 'New Arrivals', value: 'new' },
]

function ArrowCircle({ light = false }: { light?: boolean }) {
  return <span aria-hidden="true" className={`arrow-circle${light ? ' arrow-circle-light' : ''}`}>→</span>
}

function ActionLink({ to, children, outline = false }: { to: string; children: string; outline?: boolean }) {
  return <Link className={`home-action${outline ? ' home-action-outline' : ''}`} to={to}>{children}<ArrowCircle light /></Link>
}

function SectionTitle({ children }: { children: string }) {
  return <h2 className="home-section-title">{children}</h2>
}

function DeliveryIcon() {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 8h17v14H3zM20 13h5l4 5v4h-9z"/><circle cx="9" cy="24" r="2.5"/><circle cx="24" cy="24" r="2.5"/></svg>
}

function ReturnsIcon() {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 7h22v19H5zM5 12h22M12 17h8"/><path d="M9 7V4h14v3"/></svg>
}

function SupportIcon() {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 18v-3a11 11 0 0 1 22 0v3M5 17h4v8H7a2 2 0 0 1-2-2zM27 17h-4v8h2a2 2 0 0 0 2-2z"/><path d="M12 25h6"/></svg>
}

function ServiceBar() {
  const services = [
    { icon: <DeliveryIcon />, title: 'Free Delivery', copy: 'On plant orders.' },
    { icon: <ReturnsIcon />, title: 'Easy Returns', copy: 'Hassle-free within 14 days.' },
    { icon: <SupportIcon />, title: 'Plant Support', copy: 'Friendly help for plant care.' },
  ]
  return <section className="service-bar" aria-label="Shopping benefits">{services.map((service) => <div className="service-item" key={service.title}>{service.icon}<div><h3>{service.title}</h3><p>{service.copy}</p></div></div>)}</section>
}

function PlantNotesIcon({ kind }: { kind: 'water' | 'sun' | 'leaf' }) {
  if (kind === 'water') return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4s9 10 9 17a9 9 0 0 1-18 0c0-7 9-17 9-17Z"/><path d="M12 21c.5 2 1.6 3 3.5 3"/></svg>
  if (kind === 'sun') return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="6"/><path d="M16 2v4M16 26v4M2 16h4M26 16h4M6.1 6.1l2.8 2.8m14.2 14.2 2.8 2.8m0-19.8-2.8 2.8M8.9 23.1l-2.8 2.8"/></svg>
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27C7 24 5 17 6 8c7 0 13 3 14 10 0 3-1 6-4 9Z"/><path d="M16 27c1-8 4-13 10-16 2 8-1 14-10 16ZM15 26l-5-9m6 7 5-8"/></svg>
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const visiblePlants = useMemo(() => activeFilter === 'all' ? featuredPlants : featuredPlants.filter((plant) => plant.tags.includes(activeFilter as 'best' | 'new')), [activeFilter])

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <div>
            <h1>Greenery for<br />Every Room</h1>
            <p>Thoughtful plants for calmer spaces.</p>
            <div className="hero-actions"><ActionLink to="/shop">Shop Plants</ActionLink><ActionLink to="/about" outline>Explore Care</ActionLink></div>
          </div>
        </div>
        <img className="hero-image" src="/images/home-monstera.png" alt="Monstera plant in a cream pot in a calm green living room" />
      </section>

      <ServiceBar />

      <section className="space-section home-content">
        <SectionTitle>Shop by Space</SectionTitle>
        <div className="space-grid">
          <Link className="space-card" to="/shop?category=bright-light">
            <div className="space-copy"><h3>Bright<br />Corners</h3><span className="space-arrow">→</span></div>
            <img src="/images/trailing-plant.png" alt="Trailing plant on a bright windowsill" loading="lazy" />
          </Link>
          <Link className="space-card" to="/shop?category=low-light">
            <div className="space-copy"><h3>Low<br />Light</h3><span className="space-arrow">→</span></div>
            <img src="/images/zz-plant.png" alt="ZZ plant suited to a low-light room" loading="lazy" />
          </Link>
        </div>
      </section>

      <section className="plants-section home-content">
        <SectionTitle>Our Plants</SectionTitle>
        <div className="plant-filters" role="group" aria-label="Filter featured plants">
          {filters.map((filter) => <button type="button" key={filter.value} className={activeFilter === filter.value ? 'active' : ''} aria-pressed={activeFilter === filter.value} onClick={() => setActiveFilter(filter.value)}>{filter.label}</button>)}
        </div>
        <div className="plant-grid">{visiblePlants.map((plant) => <ProductCard key={plant.id} plant={plant} />)}</div>
      </section>

      <section className="care-promo">
        <div className="care-copy"><div><h2>Grow with<br />Confidence</h2><p>Simple care guidance for happier,<br className="desktop-break" /> healthier plants.</p><ActionLink to="/about">Explore Care</ActionLink></div></div>
        <img src="/images/care-monstera.png" alt="Close-up of a Monstera leaf with water droplets" loading="lazy" />
      </section>

      <section className="notes-section home-content">
        <SectionTitle>Plant Notes</SectionTitle>
        <div className="notes-benefits">
          <div><PlantNotesIcon kind="water" /><p><strong>Water Wisely</strong><span>Keep the right balance.</span></p></div>
          <div><PlantNotesIcon kind="sun" /><p><strong>Find the Light</strong><span>Match plants to your space.</span></p></div>
          <div><PlantNotesIcon kind="leaf" /><p><strong>Keep It Thriving</strong><span>Simple, seasonal care.</span></p></div>
        </div>
        <article className="notes-feature">
          <img src="/images/trailing-plant.png" alt="A leafy houseplant in a softly lit home" loading="lazy" />
          <div><h3>A Healthier Home with Houseplants</h3><p>Easy tips to help your plants flourish indoors.</p><ActionLink to="/about">Read the Notes</ActionLink></div>
        </article>
      </section>

      <section className="newsletter-section home-content">
        <h2>Stay in the Loop</h2>
        <p>Plant drops, care tips, and exclusive offers.</p>
        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <label className="sr-only" htmlFor="newsletter-email">Your email</label>
          <input id="newsletter-email" type="email" placeholder="Your email" value={email} onChange={(event) => { setEmail(event.target.value); setSubscribed(false) }} required />
          <button type="submit">{subscribed ? 'Subscribed' : 'Subscribe'}<ArrowCircle light /></button>
        </form>
        <div className="image-strip" aria-label="A look at our indoor plants">
          <img src="/images/care-monstera.png" alt="Monstera leaf" loading="lazy" />
          <img src="/images/trailing-plant.png" alt="Trailing houseplant" loading="lazy" />
          <img src="/images/birds-nest-fern.png" alt="Bird's nest fern" loading="lazy" />
          <img src="/images/parlor-palm.png" alt="Parlor palm" loading="lazy" />
          <img src="/images/rubber-plant.png" alt="Rubber plant" loading="lazy" />
        </div>
      </section>
    </div>
  )
}
