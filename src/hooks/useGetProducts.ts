import { useQuery } from '@tanstack/react-query'
import { productsAPI } from '@/services/product'

export const useGetProducts = (page: number = 1) => {
  return useQuery({
    queryKey: ['items', page],
    queryFn: () => productsAPI.getAllProducts({ page }),
    staleTime: 5000,
  })
}
