import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { getProduct } from '../data/products'
import { useStore } from '../features/cart/StoreContext'
import type { Order } from '../features/cart/StoreContext'
import './cart-checkout.css'

const money = (amount: number) => `$${amount.toFixed(2)}`

export default function CartCheckoutPage() {
  const { cart, subtotal, updateQuantity, removeFromCart, clearCart, addOrder } = useStore()
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard')
  const [confirmation, setConfirmation] = useState<Order | null>(null)
  const delivery = deliveryMethod === 'express' ? 12 : 0
  const total = subtotal + delivery

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const order: Order = {
      id: `VR-${Date.now().toString().slice(-4)}`,
      createdAt: 'Preparing for Dispatch',
      customerName: String(formData.get('fullName') ?? ''),
      email: String(formData.get('email') ?? ''),
      address: String(formData.get('address') ?? ''),
      status: 'In Progress',
      total,
      delivery,
      items: cart.map((item) => ({ ...item })),
    }
    addOrder(order)
    clearCart()
    setConfirmation(order)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (confirmation) {
    return <section className="order-confirmation"><span className="confirmation-mark">✓</span><p className="confirmation-eyebrow">Your order is in</p><h1>Thank you, {confirmation.customerName.split(' ')[0]}.</h1><p>We’re preparing your plants for a safe journey home.</p><div className="confirmation-card"><span>Order {confirmation.id}</span><strong>{money(confirmation.total)}</strong><p>A demo order confirmation has been saved in your account.</p></div><div className="confirmation-actions"><Link to="/account" className="checkout-primary">View Orders</Link><Link to="/shop" className="checkout-secondary">Continue Shopping</Link></div></section>
  }

  if (!cart.length) {
    return <section className="empty-cart"><p className="checkout-eyebrow">Verdant Room</p><h1>Your bag is empty</h1><p>Find a plant to bring a little calm into your space.</p><Link className="checkout-primary" to="/shop">Shop plants <span aria-hidden="true">→</span></Link></section>
  }

  return (
    <div className="checkout-page">
      <Link className="continue-shopping" to="/shop">← Continue Shopping</Link>
      <div className="checkout-heading"><h1>Your Bag &amp; Checkout</h1><p>Free delivery on plant orders</p></div>
      <div className="checkout-layout">
        <div className="checkout-main">
          <section className="checkout-panel selected-plants"><h2>Selected Plants</h2>
            <div className="checkout-lines">{cart.map((item) => {
              const product = getProduct(item.productId)
              if (!product) return null
              return <article className="checkout-line" key={item.key}>
                <img src={product.image} alt={product.name} />
                <div className="line-product"><Link to={`/products/${product.id}`}>{product.name}</Link><span>{item.variantName}</span><button type="button" className="remove-line" onClick={() => removeFromCart(item.key)}>Remove</button></div>
                <div className="line-quantity"><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => item.quantity === 1 ? removeFromCart(item.key) : updateQuantity(item.key, item.quantity - 1)}>−</button><span>{item.quantity}</span><button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button></div>
                <strong className="line-total">{money(item.unitPrice * item.quantity)}</strong>
              </article>
            })}</div>
          </section>
          <form className="checkout-panel delivery-panel" id="checkout-form" onSubmit={placeOrder}>
            <h2>Delivery Details</h2>
            <div className="checkout-fields">
              <label>Full Name<input name="fullName" autoComplete="name" defaultValue="Maya Lin" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" defaultValue="maya@verdantroom.example" required /></label>
              <label className="address-field">Shipping Address<input name="address" autoComplete="street-address" defaultValue="214 Cedar Lane, Seattle, WA 98101" required /></label>
            </div>
            <fieldset className="delivery-options"><legend>Delivery Method</legend>
              <label className={deliveryMethod === 'standard' ? 'selected' : ''}><input type="radio" name="delivery" value="standard" checked={deliveryMethod === 'standard'} onChange={() => setDeliveryMethod('standard')} /><span><strong>Standard Delivery</strong><small>3–5 business days</small></span><b>Free</b></label>
              <label className={deliveryMethod === 'express' ? 'selected' : ''}><input type="radio" name="delivery" value="express" checked={deliveryMethod === 'express'} onChange={() => setDeliveryMethod('express')} /><span><strong>Express Insulated</strong><small>Next-day dispatch</small></span><b>$12</b></label>
            </fieldset>
          </form>
        </div>
        <aside className="checkout-panel order-summary"><h2>Order Summary</h2><div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery ? money(delivery) : 'Free'}</span></div><div className="summary-total"><strong>Total</strong><strong>{money(total)}</strong></div><button className="place-order" type="submit" form="checkout-form">Place Order — {money(total)}<span aria-hidden="true">→</span></button><p>14-day hassle-free returns &amp; friendly plant care support included.</p></aside>
      </div>
    </div>
  )
}
