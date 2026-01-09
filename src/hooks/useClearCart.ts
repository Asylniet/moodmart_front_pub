import { useMutation, useQueryClient } from '@tanstack/react-query'
import { orderAPI } from '@/services/order'
import { getCartQueryOptions } from '@/hooks/useGetCart'

export const useClearCart = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: orderAPI.clearCart,
    onSuccess: () => {
      queryClient.resetQueries({
        queryKey: getCartQueryOptions().queryKey,
      })
    },
  })
}
