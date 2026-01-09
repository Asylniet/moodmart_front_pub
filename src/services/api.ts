import Axios from 'axios'
import { getTokens } from '@/utils/tokens'
import { AuthRequiredError } from '@/utils/exceptions/authRequiredError'
import { getApiUrl } from '@/utils/getApiUrl'
import { refreshAccessToken } from '@/services/refreshToken'

type AxiosOptions = {
  withJWT?: boolean
  endWithSlash?: boolean
  prefix?: string
}

export const axiosInstance = (
  url: string,
  options: AxiosOptions = { endWithSlash: true },
) => {
  const { refinedURL } = refineAxiosOptions(url, options)
  const axios = Axios.create({
    baseURL: refinedURL,
    timeout: 20000,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  axios.interceptors.request.use(
    (request) => {
      const url = request.url
      const hasSearchParams = url?.includes('?')
      if (options.endWithSlash && !url?.endsWith('/') && !hasSearchParams) {
        request.url = `${url}/`
      }

      if (options.withJWT) {
        const tokens = getTokens()
        if (tokens?.access) {
          request.headers.Authorization = `Bearer ${tokens?.access}`
        }
      }

      return request
    },
    (error) => {
      return Promise.reject(error)
    },
  )

  // Response interceptor to log responses
  axios.interceptors.response.use(
    (response) => response,
    async (error) => {
      const { config, response } = error

      if (options.withJWT) {
        if (response?.status === 401) {
          if (config?.sent && config._retry) {
            // Throw an error if the request has already been and retried, but the response is still 401
            throw new AuthRequiredError()
          }
          const tokens = getTokens()
          config._retry = true
          config.sent = true
          if (tokens?.refresh) {
            const { refresh } = tokens
            await refreshAccessToken(refresh)
          }
          return axios(config)
        }
      }
    },
  )

  return axios
}

const refineAxiosOptions = (url: string, options: AxiosOptions) => {
  const BASE_URL = getApiUrl()
  const { prefix } = options
  const urlParts = [BASE_URL]
  const _url = url.replaceAll('/', '')
  if (options) {
    if (prefix) {
      const _prefix = prefix.replaceAll('/', '')
      urlParts.push(_prefix)
    }
  }
  urlParts.push(_url)

  const refinedURL = urlParts.join('/')
  return { refinedURL }
}
