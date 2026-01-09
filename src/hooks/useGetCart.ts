import { queryOptions, useQuery } from '@tanstack/react-query'
import { orderAPI } from '@/services/order'

export const getCartQueryOptions = (enabled?: boolean) => {
  return queryOptions({
    queryKey: ['cart'],
    queryFn: orderAPI.getCart,
    enabled,
    staleTime: Infinity,
    gcTime: Infinity,
  })
}

export const useGetCart = (enabled?: boolean) => {
  return useQuery(getCartQueryOptions(enabled))
}
