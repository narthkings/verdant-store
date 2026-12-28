import { Link } from 'react-router-dom'
import './about.css'

function AboutIcon({ kind }: { kind: 'pot' | 'recycle' | 'support' }) {
  if (kind === 'pot') return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 12h14l-2 14H11L9 12Z"/><path d="M16 12V6m0 0c-3-3-7-2-7 1 0 3 5 3 7 2Zm0 0c3-3 7-2 7 1 0 3-5 3-7 2Z"/></svg>
  if (kind === 'recycle') return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="m12 5 3-3 3 5-3 2M7 13l-4 1 2 6 4-1m11 3 2 4-6 3-2-4M8 11l3-5 5 2m5 8 5-1 2 5m-9-10 3-4 4 4M12 18l-2 5H5"/></svg>
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 18v-3a11 11 0 0 1 22 0v3M5 17h4v8H7a2 2 0 0 1-2-2zM27 17h-4v8h2a2 2 0 0 0 2-2z"/><path d="M12 25h6"/></svg>
}

export default function AboutPage() {
  const values = [
    { kind: 'pot' as const, title: 'Sourced with Care', body: 'We partner directly with family-run greenhouses so every specimen arrives rooted, acclimated, and ready for your home.' },
    { kind: 'recycle' as const, title: 'Packed Plastic-Free', body: 'Breathable kraft sleeves, coco-coir soil collars, and recyclable boxes keep stems upright and ceramics protected in transit.' },
    { kind: 'support' as const, title: 'Guided Support', body: 'Every order includes room-by-room light guidance and 14-day healthy arrival coverage from our plant care team.' },
  ]
  return (
    <div className="about-page">
      <section className="about-hero">
        <div><h1>Our Story</h1><p>Thoughtful plants grown, potted, and packed for calmer indoor spaces.</p><Link className="about-action" to="/shop">Shop the Collection <span aria-hidden="true">→</span></Link></div>
        <img src="/images/trailing-plant.png" alt="A leafy plant in a ceramic pot on a sunlit windowsill" />
      </section>
      <section className="about-values">{values.map((value) => <article key={value.title}><AboutIcon kind={value.kind} /><h2>{value.title}</h2><p>{value.body}</p></article>)}</section>
      <section className="about-feature"><img src="/images/home-monstera.png" alt="Monstera plant in a calm green living room" /><div><h2>From Greenhouse Bench to Living Room</h2><p>Verdant Room started with a simple idea: choosing a houseplant should feel calm and clear, with honest light ratings and pots that fit right in.</p><div className="about-feature-actions"><Link className="about-action" to="/about#plant-care">Read the Journal <span aria-hidden="true">→</span></Link><Link className="about-secondary" to="/about#plant-care">Explore Care</Link></div></div></section>
      <span id="plant-care" className="about-anchor" />
    </div>
  )
}
