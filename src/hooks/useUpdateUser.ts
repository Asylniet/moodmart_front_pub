import { useMutation, useQueryClient } from '@tanstack/react-query'
import { userAPI } from '@/services/user'

export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationKey: ['user'],
    mutationFn: userAPI.updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(['profile'], data)
    },
  })
}
