import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../features/cart/StoreContext'
import './account.css'

const money = (amount: number) => `$${amount.toFixed(2)}`

export default function AccountOrdersPage() {
  const { orders, savedPlantIds, toggleSavedPlant } = useStore()
  const savedPlants = products.filter((plant) => savedPlantIds.includes(plant.id))

  return (
    <div className="account-page">
      <section className="account-profile">
        <div className="profile-person"><span className="profile-avatar">ML</span><div><h1>Maya Lin</h1><p>Seattle, WA · Bright South-East Windows</p></div></div>
        <Link className="account-cta" to="/shop?category=new">Browse New Arrivals <span aria-hidden="true">→</span></Link>
      </section>

      <section className="account-orders">
        <h2>Recent Orders</h2>
        {orders.length ? <div className="order-list">{orders.map((order) => {
          const names = order.items.map((item) => {
            const product = products.find((entry) => entry.id === item.productId)
            return product ? `${item.quantity > 1 ? `${item.quantity} × ` : ''}${product.name}` : ''
          }).filter(Boolean).join(' + ')
          return <article className="account-order" key={order.id}>
            <div><p>Order #{order.id} · {order.createdAt}</p><strong>{names}</strong></div>
            <span className={`order-status${order.status === 'Delivered' ? ' delivered' : ''}`}>{order.status}</span>
            <b>{money(order.total)}</b>
          </article>
        })}</div> : <div className="account-empty"><p>Your demo order history will appear here after checkout.</p><Link to="/shop">Browse plants</Link></div>}
      </section>

      <section className="saved-section">
        <h2>Saved Plants</h2>
        {savedPlants.length ? <div className="saved-grid">{savedPlants.map((plant) => <article className="saved-plant" key={plant.id}>
          <Link to={`/products/${plant.id}`}><img src={plant.image} alt={`${plant.name} in a pot`} loading="lazy" /><strong>{plant.name}</strong><span>${plant.price}</span></Link>
          <button type="button" aria-label={`Remove ${plant.name} from saved plants`} onClick={() => toggleSavedPlant(plant.id)}>×</button>
        </article>)}</div> : <div className="account-empty"><p>Save a plant you love and it will appear here.</p><Link to="/shop">Find a plant</Link></div>}
      </section>
    </div>
  )
}
