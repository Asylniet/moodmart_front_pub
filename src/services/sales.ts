import { Promo, PromoResponse } from '@/core/type/promo.type'
import { axiosInstance } from './api'

class SalesAPI {
  private axios = axiosInstance('sales', { prefix: 'api' })

  getAllSales = async () => {
    let url = '/'

    const response = await this.axios.get<PromoResponse>(url)

    return response.data
  }

  getSale = async (promoId: string) => {
    let url = `/${promoId}`

    const response = await this.axios.get<Promo>(url)

    return response.data
  }
}

export const salesAPI = new SalesAPI()
