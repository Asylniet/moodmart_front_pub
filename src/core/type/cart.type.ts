import { Product } from '@/core/type/product.type'

export type Cart = {
  id: number
  item: number
  item_details: Product
  quantity: number
  order: number
}
