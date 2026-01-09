import { axiosInstance } from '@/services/api'
import {
  RefreshTokenParams,
  RefreshTokenResponse,
  SendSmsParams,
  SendSmsResponse,
  VerifyParams,
  VerifyResponse,
} from '@/core/type/auth.type'
import { cleanPhoneNumber } from '@/utils/cleanPhoneNumber'
import { User } from '@/core/type/user.type'
import { saveTokens } from '@/utils/tokens'

class AuthAPI {
  private axios = axiosInstance('auth', { endWithSlash: true, withJWT: false })

  send_sms = async (params: SendSmsParams) => {
    params.phone_number = cleanPhoneNumber(params.phone_number)
    const response = await this.axios.post<SendSmsResponse>('/send_sms', params)
    return response.data
  }

  verify_sms = async (params: VerifyParams) => {
    const response = await this.axios.post<VerifyResponse>(
      '/verify_sms',
      params,
    )
    return response.data
  }
}

export const authAPI = new AuthAPI()
