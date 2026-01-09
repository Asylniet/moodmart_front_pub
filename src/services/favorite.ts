import { axiosInstance } from '@/services/api'
import { Product } from '@/core/type/product.type'
import { Favorite, FavoriteResponse } from '@/core/type/favorite.type'

class FavoriteAPI {
  private axios = axiosInstance('favorite_items', {
    prefix: 'api',
    withJWT: true,
    endWithSlash: true,
  })

  getFavorites = async () => {
    try {
      const response = await this.axios.get<FavoriteResponse>('/')
      return response.data
    } catch (error) {
      throw error
    }
  }

  addFavorite = async (params: { item: Product['id'] }) => {
    try {
      const response = await this.axios.post<Favorite>('/', params)
      return response.data
    } catch (error) {
      throw error
    }
  }

  removeFavorite = async (productId: Product['id']) => {
    try {
      const response = await this.axios.delete(`/${productId}/`)
      if (response && (response.status === 204 || response.status === 200)) {
        return response.data
      } else {
        return null
      }
    } catch (error) {
      throw error
    }
  }
}

export const favoriteAPI = new FavoriteAPI()
