export type Category = {
  id: number
  mmid: string
  name: string
  updated: string | null
  external_code: string | null
  use_parent_vat: boolean
  archived: boolean
  updated_at: string
  href: string | null
  items_count: number
  photo: string | null
  subcategories: Category[]
}
