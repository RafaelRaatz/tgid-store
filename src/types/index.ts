export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  description: string
  stock: number
  rating: number
  reviews: number
  featured: boolean
}

export interface CartItem extends Product {
  quantity: number
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'name'

export interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product) => void
  removeItem: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export interface WishlistStore {
  items: Product[]
  toggleFavorite: (product: Product) => void
  isFavorite: (id: number) => boolean
}

export interface UIStore {
  isDark: boolean
  toggleTheme: () => void
}
