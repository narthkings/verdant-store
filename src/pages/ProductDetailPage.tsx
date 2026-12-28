import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '../components/products/ProductCard'
import { getProduct, products } from '../data/products'
import { useStore } from '../features/cart/StoreContext'
import './product-detail.css'

export default function ProductDetailPage() {
  const { productId = '' } = useParams()
  const product = getProduct(productId)
  const { addToCart } = useStore()
  const [pot, setPot] = useState<'cream-6' | 'terracotta-8'>('cream-6')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) return <section className="detail-missing"><h1>Plant not found</h1><Link to="/shop">Back to Shop</Link></section>

  const selectedProduct = product
  const price = selectedProduct.price + (pot === 'terracotta-8' ? 14 : 0)
  const related = products.filter((item) => item.id !== selectedProduct.id).slice(0, 4)

  function addProduct() {
    const variantName = pot === 'cream-6' ? '6in Cream Ceramic' : '8in Terracotta'
    addToCart(selectedProduct.id, quantity, pot, variantName, price)
    setAdded(true)
  }

  return (
    <div className="detail-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/shop">← Back to Shop</Link><span>/</span><Link to="/shop">Our Plants</Link><span>/</span><span aria-current="page">{product.name}</span></nav>
      <section className="detail-layout">
        <div className="detail-gallery"><img src={product.image} alt={`${product.name} potted in cream ceramic`} /><div className="plant-facts"><div><span>Light</span><strong>{product.light}</strong></div><div><span>Watering</span><strong>{product.water}</strong></div><div><span>Pet Safe</span><strong>{product.petSafe}</strong></div></div></div>
        <article className="detail-panel">
          {product.badge && <span className="detail-badge">{product.badge}</span>}
          <h1>{product.name}</h1>
          <p className="detail-price">${price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <fieldset className="pot-options"><legend>Choose Pot Size</legend>
            <button type="button" className={pot === 'cream-6' ? 'selected' : ''} aria-pressed={pot === 'cream-6'} onClick={() => { setPot('cream-6'); setAdded(false) }}>6&quot; Cream Ceramic (${product.price})</button>
            <button type="button" className={pot === 'terracotta-8' ? 'selected' : ''} aria-pressed={pot === 'terracotta-8'} onClick={() => { setPot('terracotta-8'); setAdded(false) }}>8&quot; Terracotta (+$14)</button>
          </fieldset>
          <div className="detail-actions">
            <div className="quantity-stepper" aria-label="Quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}>+</button></div>
            <button type="button" className="add-to-bag" onClick={addProduct}>{added ? 'Added to Bag' : `Add to Bag — $${(price * quantity).toFixed(2)}`}<span aria-hidden="true">→</span></button>
          </div>
          {added && <Link className="detail-view-bag" to="/cart">View your bag</Link>}
        </article>
      </section>
      <section className="related-products"><h2>More for Calm Spaces</h2><div className="related-grid">{related.map((plant) => <ProductCard key={plant.id} plant={plant} />)}</div></section>
    </div>
  )
}
