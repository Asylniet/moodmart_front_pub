import { User } from '@/core/type/user.type'
import { Cart } from '@/core/type/cart.type'

export type OldOrderItem = {
  productId: string
  quantity: number
}

export type OldOrder = {
  id: string
  status: 'delivered' | 'delivery' | 'awaiting'
  date: Date
  items: OldOrderItem[]
  totalQuantity: number
  totalPrice: number
  customerId: string
}

export type Order = {
  id: number
  user: number
  status: string
  delivery_date: string | null
  delivery_address: string | null
  delivery_price: number
  discount_price: number
  bonus_price: number
  total_price: number
  payment_type: string
  delivery_type: string
  carts: Cart[]
  transaction_id: string
  verified: boolean
  error_code: string
  error_text: string
}

export type OrderResponse = {
  count: number
  next: string | null
  previous: string | null
  results: Order[]
}
