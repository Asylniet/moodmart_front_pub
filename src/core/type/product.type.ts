import { Category } from './category.type'
import { InfinitList } from './generic.type'
import { Tag } from '@/core/type/tag.type'

export type ProductImage = {
  id: number
  status: 'scroll' | 'main'
  photo: string
}

export type Product = {
  id: number
  mmid: string
  account_id: string
  archived: boolean
  description: string
  name: string
  code: string | null
  quantity: number
  effective_vat: number
  effective_vat_enabled: boolean
  vat: number
  vat_enabled: boolean
  volume: number | null
  min_price: number
  sale_price?: number
  buy_price: number
  category: Category
  weight: number | null
  href?: string | null
  updated_at?: string
  tags?: Tag[] | undefined
  is_new?: boolean
  is_hit?: boolean
  discount?: number
  effective_discount?: number
  usage?: string
  extra_info?: string
  ingredients?: string
  in_stock?: boolean
  shade?: Shade[] | null
  reviews?: Review[]
  average_rating?: number
  images?: ProductImage[] | undefined
}

type ReviewAuthor = {
  id: number
  first_name: string
}
export type Review = {
  id?: number
  rating: number
  author: ReviewAuthor
  date: string
  pros: string
  cons: string
  comment: string
  item: Product['id']
}
export type ReviewConfirmForm = {
  rating: number
  author: number | null
  date: string
  pros: string
  cons: string
  comment: string
  item: Product['id']
}
export type ReviewResponse = InfinitList<Review>

export type Shade = {
  name: string
  hexColor: string
}

export type ProductResponse = InfinitList<Product>
