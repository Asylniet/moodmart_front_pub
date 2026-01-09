import { RefreshTokenResponse } from '@/core/type/auth.type'
import { saveTokens } from '@/utils/tokens'
import { getApiUrl } from '@/utils/getApiUrl'

export const refreshAccessToken = async (refresh: string) => {
  const BASE_URL = getApiUrl()
  await fetch(`${BASE_URL}/auth/refresh/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refresh }),
  }).then(async (res) => {
    const { access } = (await res.json()) as RefreshTokenResponse
    if (res.status === 200) {
      saveTokens({ access, refresh: refresh })
    }
    else if (res.status === 401) {
      window.location.href='/login'
    }
  })
}
