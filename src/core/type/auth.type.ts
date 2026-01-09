export type RegisterParams = {
  username: string
  password: string
  phone_number: string
}

export type SendSmsParams = {
  phone_number: string
}

export type SendSmsResponse = {
  uid: string
  phone_number: string
}

export type VerifyParams = {
  uid: string
  code: number
}

export type VerifyResponse = {
  user_id: number
  phone_number: string
  token: TokenResponse
  action: 'login' | 'register'
}

export type RefreshTokenParams = {
  refresh: string
}

export type RefreshTokenResponse = {
  access: string
}

export type TokenResponse = {
  access: string
  refresh: string
}
