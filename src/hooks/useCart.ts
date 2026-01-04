import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '@/types'

type CartStore = {
  items: CartItem[]
  addItem: (product: Product, quantity: number, selectedOptions: any) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getItemCount: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity, selectedOptions) => {
        const existingItem = get().items.find(item => item.id === product.id)

        if (existingItem) {
          set({
            items: get().items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          set({
            items: [
              ...get().items,
              {
                id: product.id,
                product,
                quantity,
                selectedOptions
              }
            ]
          })
        }
      },

      removeItem: (itemId) => {
        set({
          items: get().items.filter(item => item.id !== itemId)
        })
      },

      updateQuantity: (itemId, quantity) => {
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
        })
      },

      clearCart: () => {
        set({ items: [] })
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },

      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          const price = calculateItemPrice(item)
          return total + price * item.quantity
        }, 0)
      }
    }),
    {
      name: 'pmtisk-cart-storage',
      getStorage: () => localStorage,
    }
  )
)

function calculateItemPrice(item: CartItem): number {
  let price = item.product.price_base

  // Apply quantity discount
  if (item.quantity >= 101) {
    price *= 0.8  // 20% discount
  } else if (item.quantity >= 51) {
    price *= 0.85  // 15% discount
  } else if (item.quantity >= 11) {
    price *= 0.9   // 10% discount
  }

  // Add lamination cost if selected
  if (item.selectedOptions.lamination) {
    price += 50
  }

  // Add double-sided cost if selected
  if (item.selectedOptions.doubleSided) {
    price *= 1.5  // 50% increase for double-sided
  }

  return price
}