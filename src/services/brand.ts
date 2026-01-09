import { Tag } from '@/core/type/tag.type'
import { axiosInstance } from './api'
import { getApiUrl } from '@/utils/getApiUrl'

class TagsAPI {
  private axios = axiosInstance('tags', {
    prefix: 'api',
    endWithSlash: true,
  })

  private BASE_URL = getApiUrl()

  fetchAllBrands = async () => {
    const response = await fetch(`${this.BASE_URL}/api/tags/?is_brand=1`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error(response.statusText)
    }

    return (await response.json()) as Tag[]
  }

  // Method to get all brands, including handling pagination
  getAllBrands = async () => {
    const url = '/?is_brand=1'
    const response = await this.axios.get<Tag[]>(url)
    return response.data
  }
  getDisplayedBrands = async () => {
    const url = '/?is_brand=1&is_displayed=1'
    const response = await this.axios.get<Tag[]>(url)
    return response.data
  }
}

export const tagsAPI = new TagsAPI()
