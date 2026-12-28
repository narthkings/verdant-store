export type Product = {
  id: string
  name: string
  price: number
  image: string
  light: string
  water: string
  petSafe: string
  category: 'bright-light' | 'low-light' | 'medium-light'
  badge?: string
  tags: Array<'best' | 'new'>
  description: string
}

export const products: Product[] = [
  {
    id: 'rubber-plant', name: 'Rubber Plant', price: 38, image: '/images/rubber-plant.png',
    light: 'Bright Indirect', water: 'Every 7–10 days', petSafe: 'Keep out of reach',
    category: 'bright-light', badge: 'Best Seller', tags: ['best', 'new'],
    description: 'Glossy, sculptural burgundy-green leaves that bring calm structure to bright living rooms and home offices.',
  },
  {
    id: 'parlor-palm', name: 'Parlor Palm', price: 38, image: '/images/parlor-palm.png',
    light: 'Low–Medium Light', water: 'Every 7 days', petSafe: 'Pet friendly',
    category: 'low-light', tags: ['best'],
    description: 'Soft, arching fronds bring an easy tropical touch to corners that need a little life.',
  },
  {
    id: 'zz-plant', name: 'ZZ Plant', price: 38, image: '/images/zz-plant.png',
    light: 'Low Light', water: 'Every 2–3 weeks', petSafe: 'Keep out of reach',
    category: 'low-light', tags: ['new'],
    description: 'A resilient, sculptural plant with glossy upright leaves, suited to softly lit rooms and busy routines.',
  },
  {
    id: 'birds-nest-fern', name: "Bird's Nest Fern", price: 38, image: '/images/birds-nest-fern.png',
    light: 'Medium Light', water: 'Keep soil lightly moist', petSafe: 'Keep out of reach',
    category: 'medium-light', tags: ['best', 'new'],
    description: 'Fresh, rippled fronds unfurl from the center to make a bright, leafy focal point.',
  },
  {
    id: 'monstera-deliciosa', name: 'Monstera Deliciosa', price: 54, image: '/images/home-monstera.png',
    light: 'Bright Indirect', water: 'Every 7–10 days', petSafe: 'Keep out of reach',
    category: 'bright-light', tags: ['best'],
    description: 'An expressive statement plant with generous split leaves that grows beautifully in a bright room.',
  },
]

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId)
}

export const demoCart = [
  { key: 'rubber-plant-cream-6', productId: 'rubber-plant', variantId: 'cream-6', variantName: '6in Cream Ceramic', unitPrice: 38, quantity: 1 },
  { key: 'parlor-palm-cream-6', productId: 'parlor-palm', variantId: 'cream-6', variantName: '6in Cream Ceramic', unitPrice: 38, quantity: 1 },
]
