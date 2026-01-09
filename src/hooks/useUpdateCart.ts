import { cartAPI } from '@/services/cart'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getCartQueryOptions } from '@/hooks/useGetCart'

export const useUpdateCart = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cartAPI.updateCart,
    onSuccess: (data) => {
      queryClient.setQueryData(getCartQueryOptions().queryKey, (oldData) => {
        if (!oldData) return oldData

        const newCarts = oldData.carts.map((cart) => {
          if (cart.id === data.id) {
            return data
          }

          return cart
        })

        return {
          ...oldData,
          carts: newCarts,
        }
      })
    },
  })
}
