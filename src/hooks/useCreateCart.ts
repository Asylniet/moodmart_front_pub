import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartAPI } from '@/services/cart'
import { Product } from '@/core/type/product.type'
import { getCartQueryOptions } from '@/hooks/useGetCart'
import { Cart } from '@/core/type/cart.type'

export const useCreateCart = (onSuccess?: (data: Cart) => void) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (item: Product) => cartAPI.createCart(item.id),
    onSuccess: (data) => {
      queryClient.setQueryData(getCartQueryOptions().queryKey, (oldData) => {
        if (!oldData) {
          queryClient.invalidateQueries({
            queryKey: getCartQueryOptions().queryKey,
          })
          return
        }

        const newCarts = [...oldData.carts!, data]
        return {
          ...oldData,
          carts: newCarts,
        }
      })

      onSuccess?.(data)
    },
  })
}
