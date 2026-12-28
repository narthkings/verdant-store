import { Link, Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import ShopPage from '../pages/ShopPage'
import ProductDetailPage from '../pages/ProductDetailPage'
import CartCheckoutPage from '../pages/CartCheckoutPage'
import AccountOrdersPage from '../pages/AccountOrdersPage'
import AboutPage from '../pages/AboutPage'

function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="page-placeholder page-shell">
      <p className="eyebrow">Verdant Room</p>
      <h1>{title}</h1>
      <p>This page will be developed in a later stage.</p>
      <Link className="button button-primary" to="/shop">Explore the shop <span aria-hidden="true">→</span></Link>
    </section>
  )
}

function NotFound() {
  return <PagePlaceholder title="Page not found" />
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/shop" element={<ShopPage />} />
      <Route path="/products/:productId" element={<ProductDetailPage />} />
      <Route path="/cart" element={<CartCheckoutPage />} />
      <Route path="/account" element={<AccountOrdersPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
