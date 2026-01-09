import { Category } from '@/core/type/category.type'
import { axiosInstance } from './api'

class CategoriesAPI {
  private axios = axiosInstance('categories', {
    prefix: 'api',
    endWithSlash: true,
  })

  getAllCategories = async () => {
    const response = await this.axios.get<Category[]>('')
    return response.data
  }
}
export const categoriesAPI = new CategoriesAPI()
