import { UpdateUser, User } from '@/core/type/user.type'
import { axiosInstance } from '@/services/api'

class UserAPI {
  private axios = axiosInstance('auth', { withJWT: true, endWithSlash: true })

  getProfile = async () => {
    const response = await this.axios.get<User>('/profile')
    return response.data
  }

  updateProfile = async (user: UpdateUser) => {
    const response = await this.axios.patch<User>('/profile', user)
    return response.data
  }
}

export const userAPI = new UserAPI()
