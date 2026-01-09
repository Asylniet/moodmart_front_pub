import { create } from 'zustand'
import { persist, createJSONStorage, PersistOptions } from 'zustand/middleware'
import { Product } from '@/core/type/product.type'
import { Order } from '@/core/type/order.type'
import { Cart } from '@/core/type/cart.type'

interface CartState {
  cart?: Order
  isLoading: boolean
  totalItems: number
  setCart: (cart: Order) => void
  addProductToCart: (product: Product) => Cart
  updateProductInCart: (cart_id: number, quantity: number) => void
  removeProductFromCart: (product_id: number) => void
  clearCart: () => void
}

const initialOrder: Order = {
  id: 0,
  user: 0,
  status: 'new',
  delivery_date: null,
  delivery_address: null,
  delivery_type: '',
  payment_type: '',
  delivery_price: 0,
  discount_price: 0,
  bonus_price: 0,
  total_price: 0,
  carts: [],
  transaction_id: '',
  verified: false,
  error_code: '',
  error_text: '',
}

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: initialOrder,
      isLoading: false,
      totalItems: 0,
      setCart: (cart) => {
        set({ cart })
        const totalItems = (cart?.carts || []).reduce(
          (total, product) => total + (product?.quantity || 0),
          0,
        )
        set({ totalItems })
      },
      addProductToCart: (product) => {
        let newCartItem: Cart = {} as Cart

        set((state) => {
          newCartItem = {
            id: Date.now(),
            item: Number(product.id),
            quantity: 1,
            item_details: product,
            order: state.cart?.id || 0,
          }
          const updatedCarts = [...state.cart?.carts!, newCartItem]
          const totalItems = updatedCarts.reduce(
            (total, product) => total + (product?.quantity || 0),
            0,
          )
          return {
            cart: {
              ...(state.cart || initialOrder),
              carts: updatedCarts,
            },
            totalItems,
          }
        })

        return newCartItem
      },
      updateProductInCart: (cart_id, quantity) => {
        set((state) => {
          const updatedCarts =
            state.cart?.carts!.map((cartItem) =>
              cartItem.id === cart_id ? { ...cartItem, quantity } : cartItem,
            ) || []
          const totalItems = updatedCarts.reduce(
            (total, product) => total + (product?.quantity || 0),
            0,
          )
          return {
            cart: {
              ...(state.cart || initialOrder),
              carts: updatedCarts,
            },
            totalItems,
          }
        })
      },
      removeProductFromCart: (cart_id) => {
        set((state) => {
          const updatedCarts =
            state.cart?.carts.filter((cartItem) => cartItem.id !== cart_id) ||
            []
          const totalItems = updatedCarts.reduce(
            (total, product) => total + (product?.quantity || 0),
            0,
          )
          return {
            cart: {
              ...(state.cart || initialOrder),
              carts: updatedCarts,
            },
            totalItems,
          }
        })
      },
      clearCart: () => {
        set({ cart: initialOrder, totalItems: 0 })
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
    } as PersistOptions<CartState>,
  ),
)

export { useCartStore }
