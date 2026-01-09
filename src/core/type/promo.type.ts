export type Promo = {
  id: string
  title: string
  description: string
  short_description: string
  start_date: string
  end_date: string
  amount: any
  percent: string
  items: number[]
  photo?: string
}

export type PromoResponse = {
  count: number
  next: string
  previous: string
  results: Promo[]
}
