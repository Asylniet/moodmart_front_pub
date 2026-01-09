import { TokenResponse } from '@/core/type/auth.type'
import Cookies from 'universal-cookie'

type SaveTokensOptions = TokenResponse & {
  accessMaxAge?: number
  refreshMaxAge?: number
}

export const saveTokens = ({
  access,
  refresh,
  refreshMaxAge = 60 * 60 * 24 * 7,
  accessMaxAge = 60 * 60,
}: SaveTokensOptions) => {
  if (typeof window === 'undefined') return
  const cookies = new Cookies()

  cookies.set('access', access, { path: '/', maxAge: accessMaxAge })
  cookies.set('refresh', refresh, { path: '/', maxAge: refreshMaxAge })
}

export const getTokens = () => {
  if (typeof window === 'undefined') return
  const cookies = new Cookies()
  const access = cookies.get<string | null>('access')
  const refresh = cookies.get('refresh')

  return { access, refresh }
}

export const removeTokens = () => {
  if (typeof window === 'undefined') return
  const cookies = new Cookies()
  cookies.remove('access')
  cookies.remove('refresh')
}
