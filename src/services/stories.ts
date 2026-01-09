import { InfinitList } from '@/core/type/generic.type'
import { getApiUrl } from '@/utils/getApiUrl'

export type StoryResponse = {
  name: string
  cover: string
  fresh_contents: {
    name?: string
    text?: string
    file?: string
    type?: string
    link?: string
    button_text?: string
  }[]
}

export type StoriesResponse = InfinitList<StoryResponse>

class StoriesAPI {
  getStories = async (): Promise<StoriesResponse> => {
    try {
      const baseURL = getApiUrl()
      const response = await fetch(`${baseURL}/api/stories`, {
        method: 'GET',
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error(response.statusText)
      }
      const res = (await response.json()) as StoriesResponse
      return res
    } catch (e) {
      return Promise.reject(e)
    }
    // const response = await this.axios.get<StoryResponse>('',{
    //   headers: {
    //     'Cache-Control': 'no-cache, no-store, must-revalidate',
    //       Pragma: 'no-cache',
    //       Expires: '0',
    //   },
    // });
    //
    // return response.data;
  }
}

export const storiesAPI = new StoriesAPI()
