import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/products/ProductCard'
import { products } from '../data/products'
import './shop.css'

const categories = [
  { label: 'All Plants', value: 'all' },
  { label: 'Best Sellers', value: 'best' },
  { label: 'New Arrivals', value: 'new' },
  { label: 'Bright Light', value: 'bright-light' },
  { label: 'Low Light', value: 'low-light' },
]

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const selectedCategory = searchParams.get('category') ?? 'all'
  const filtered = useMemo(() => products.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(query.trim().toLowerCase())
    const matchesCategory = selectedCategory === 'all' ||
      product.category === selectedCategory || product.tags.includes(selectedCategory as 'best' | 'new')
    return matchesQuery && matchesCategory
  }), [query, selectedCategory])

  function chooseCategory(value: string) {
    const next = new URLSearchParams(searchParams)
    if (value === 'all') next.delete('category')
    else next.set('category', value)
    setSearchParams(next)
  }

  return (
    <div className="shop-page">
      <section className="shop-banner">
        <div><h1>Shop All Plants</h1><p>Hand-picked indoor plants, potted in breathable ceramics and packed for<br className="wide-break" /> safe arrival.</p></div>
        <label className="shop-search"><span className="search-symbol" aria-hidden="true">⌕</span><span className="sr-only">Search plants</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search plants..." /></label>
      </section>
      <section className="shop-results">
        <div className="shop-filter-row">
          <div className="shop-filters" role="group" aria-label="Plant categories">
            {categories.map((category) => <button type="button" key={category.value} className={selectedCategory === category.value ? 'active' : ''} aria-pressed={selectedCategory === category.value} onClick={() => chooseCategory(category.value)}>{category.label}</button>)}
          </div>
          <span className="plant-count">{filtered.length} {filtered.length === 1 ? 'plant' : 'plants'}</span>
        </div>
        {filtered.length ? <div className="shop-grid">{filtered.map((plant) => <ProductCard key={plant.id} plant={plant} />)}</div> : <div className="shop-empty"><h2>No plants found</h2><p>Try another name or category.</p><button type="button" onClick={() => { setQuery(''); chooseCategory('all') }}>Clear filters</button></div>}
      </section>
    </div>
  )
}
