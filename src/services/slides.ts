import { axiosInstance } from './api'
import { getApiUrl } from '@/utils/getApiUrl'

export type Slide = {
  id: number
  is_active: boolean
  photo: string
  title?: string
  description?: string
  link?: string
  button_text?: string
}

export type WrapperResponse = {
  count: number
  next: string
  previous: string
  results: Slide[]
}
class WrapperApi {
  getWrapper = async (): Promise<Slide[]> => {
    try {
      const baseURL = getApiUrl()
      const response = await fetch(`${baseURL}/api/wrapper-photos/`, {
        method: 'GET',
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error(response.statusText)
      }

      const res = (await response.json()) as WrapperResponse
      return res.results
    } catch (e) {
      return Promise.reject(e)
    }
  }
}

export const wrapperAPI = new WrapperApi()
