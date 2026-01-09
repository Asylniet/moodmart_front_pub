export type InfinitList<T> = {
  count: number
  next?: string
  previous?: string
  results: T[]
}
