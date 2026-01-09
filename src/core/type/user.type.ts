import { Order } from './order.type'

export type User = {
  id: number
  first_name: string
  last_name: string
  phone_number: string
  profile_photo: string
  email?: string
  bonus: number
  orders: Order[]
  default_address?: Partial<Address>
}

export type Address = {
  id: number
  city: string
  street: string
  home_number: string
  index_code: string
  additional_info: string
}

export type UpdateUser = Pick<
  User,
  'first_name' | 'last_name' | 'phone_number' | 'email' | 'default_address'
>
