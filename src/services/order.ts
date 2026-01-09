import { axiosInstance } from '@/services/api'
import { Order, OrderResponse } from '@/core/type/order.type'

export interface UpdateOrderData {
  delivery_type?: 'delivery' | 'pickup'
  payment_type?: 'kaspi' | 'cloudpayments'
  delivery_price?: number
  delivery_address?: string
}

class OrderAPI {
  private axios = axiosInstance('orders', {
    prefix: 'api',
    withJWT: true,
    endWithSlash: true,
  })

  getOrder = async (order_id: Order['id'], is_new?: number) => {
    const url =
      is_new !== undefined ? `/${order_id}?is_new=${is_new}` : `/${order_id}`
    const response = await this.axios.get<Order>(url)
    return response.data
  }

  getCart = async () => {
    const response = await this.axios.get<OrderResponse>(`/`, {
      params: { is_new: 1 },
    })

    return response.data.results[0] || null
  }

  clearCart = async (order_id: Order['id']) => {
    const response = await this.axios.delete(`/${order_id}`)
  }

  updateOrder = async (order_id: Order['id'], data: UpdateOrderData) => {
    const response = await this.axios.patch(`/${order_id}/`, data)
    return response.data
  }

  proceedToPayment = async (order_id: Order['id']) => {
    const response = await this.axios.post(`/${order_id}/proceed_to_payment/`)
    return response.data
  }

  check_kaspi = async (order_id: Order['id']) => {
    const response = await this.axios.post(`/${order_id}/check_kaspi/`)
    return response.data
  }
}

export const orderAPI = new OrderAPI()
