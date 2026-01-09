import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartAPI } from '@/services/cart'
import { getCartQueryOptions } from '@/hooks/useGetCart'

export const useDeleteCart = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cartAPI.deleteCart,
    onSuccess: (_, id) => {
      queryClient.setQueryData(getCartQueryOptions().queryKey, (oldData) => {
        if (!oldData) return oldData

        const newCarts = oldData.carts.filter((cart) => cart.id !== id)

        return {
          ...oldData,
          carts: newCarts,
        }
      })
    },
  })
}
