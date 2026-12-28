import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { demoCart } from '../../data/products'

export type CartItem = {
  key: string
  productId: string
  variantId: string
  variantName: string
  unitPrice: number
  quantity: number
}

export type Order = {
  id: string
  createdAt: string
  customerName: string
  email: string
  address: string
  status: string
  total: number
  delivery: number
  items: CartItem[]
}

type StoreContextValue = {
  cart: CartItem[]
  cartCount: number
  subtotal: number
  orders: Order[]
  savedPlantIds: string[]
  addToCart: (productId: string, quantity: number, variantId?: string, variantName?: string, unitPrice?: number) => void
  updateQuantity: (key: string, quantity: number) => void
  removeFromCart: (key: string) => void
  clearCart: () => void
  addOrder: (order: Order) => void
  toggleSavedPlant: (productId: string) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const demoOrders: Order[] = [
  { id: 'VR-2084', createdAt: 'Preparing for Dispatch', customerName: 'Maya Lin', email: 'maya@verdantroom.example', address: '214 Cedar Lane, Seattle, WA 98101', status: 'In Progress', total: 76, delivery: 0, items: demoCart },
  { id: 'VR-1940', createdAt: 'Delivered Dec 12', customerName: 'Maya Lin', email: 'maya@verdantroom.example', address: '214 Cedar Lane, Seattle, WA 98101', status: 'Delivered', total: 54, delivery: 0, items: [{ key: 'monstera-deliciosa-terracotta-8', productId: 'monstera-deliciosa', variantId: 'terracotta-8', variantName: '8in Cream Pot', unitPrice: 54, quantity: 1 }] },
]

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStored('verdant-cart', demoCart))
  const [orders, setOrders] = useState<Order[]>(() => readStored('verdant-orders', demoOrders))
  const [savedPlantIds, setSavedPlantIds] = useState<string[]>(() => readStored('verdant-saved-plants', ['zz-plant', 'birds-nest-fern']))

  useEffect(() => { window.localStorage.setItem('verdant-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { window.localStorage.setItem('verdant-orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { window.localStorage.setItem('verdant-saved-plants', JSON.stringify(savedPlantIds)) }, [savedPlantIds])

  function addToCart(productId: string, quantity: number, variantId = 'cream-6', variantName = '6in Cream Ceramic', unitPrice?: number) {
    const key = `${productId}-${variantId}`
    setCart((items) => {
      const existing = items.find((item) => item.key === key)
      if (existing) return items.map((item) => item.key === key ? { ...item, quantity: item.quantity + quantity } : item)
      return [...items, { key, productId, variantId, variantName, unitPrice: unitPrice ?? 38, quantity }]
    })
  }

  function updateQuantity(key: string, quantity: number) {
    if (quantity < 1) return
    setCart((items) => items.map((item) => item.key === key ? { ...item, quantity } : item))
  }

  function removeFromCart(key: string) { setCart((items) => items.filter((item) => item.key !== key)) }
  function clearCart() { setCart([]) }
  function addOrder(order: Order) { setOrders((items) => [order, ...items]) }
  function toggleSavedPlant(productId: string) {
    setSavedPlantIds((ids) => ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId])
  }

  const value = useMemo(() => ({
    cart,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    orders,
    savedPlantIds,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    addOrder,
    toggleSavedPlant,
  }), [cart, orders, savedPlantIds])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const value = useContext(StoreContext)
  if (!value) throw new Error('useStore must be used inside StoreProvider')
  return value
}
