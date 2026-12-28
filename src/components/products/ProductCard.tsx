import { Link } from 'react-router-dom'
import { useStore } from '../../features/cart/StoreContext'
import type { Product } from '../../data/products'
import './product-card.css'

export function ProductCard({ plant }: { plant: Product }) {
  const { savedPlantIds, toggleSavedPlant } = useStore()
  const saved = savedPlantIds.includes(plant.id)
  return (
    <article className="plant-card">
      <Link to={`/products/${plant.id}`} className="plant-photo-link" aria-label={`View ${plant.name}`}>
        <img className="plant-photo" src={plant.image} alt={`${plant.name} in a cream ceramic pot`} loading="lazy" />
        <span className="light-label">{plant.light}</span>
      </Link>
      <button className={`save-plant${saved ? ' is-saved' : ''}`} type="button" aria-pressed={saved} aria-label={saved ? `Remove ${plant.name} from saved plants` : `Save ${plant.name}`} onClick={() => toggleSavedPlant(plant.id)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 8.8c0 4.1-8.4 10-8.4 10s-8.4-5.9-8.4-10A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.4 2.3Z" /></svg>
      </button>
      <div className="plant-card-info">
        <div><Link to={`/products/${plant.id}`} className="plant-name">{plant.name}</Link><p className="plant-price">${plant.price}</p></div>
        <Link to={`/products/${plant.id}`} className="add-plant">+ Add</Link>
      </div>
    </article>
  )
}
