import { axiosInstance } from './api'
import { Cart } from '@/core/type/cart.type'

class CartAPI {
  private axios = axiosInstance('carts', {
    prefix: 'api',
    withJWT: true,
    endWithSlash: true,
  })

  createCart = async (item_id: number) => {
    const response = await this.axios.post<Cart>('/', {
      item: item_id,
    })
    return response.data
  }

  updateCart = async ({
    cart_id,
    quantity,
  }: {
    cart_id: number
    quantity: number
  }) => {
    const response = await this.axios.patch<Cart>(`/${cart_id}/`, {
      quantity: quantity,
    })

    return response.data
  }

  deleteCart = async (cart_id: number) => {
    const response = await this.axios.delete(`/${cart_id}/`)
    return response.data
  }
}

export const cartAPI = new CartAPI()
