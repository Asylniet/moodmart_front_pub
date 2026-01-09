import { Product } from '@/core/type/product.type'

export type Tag = {
  id: number
  items_count: number
  items: number[]
  name: string
  is_brand: boolean
  is_displayed: boolean
  image: string | null
}

export type TagResponse = {
  count: number
  next: string
  previous: string
  results: Tag[]
}
