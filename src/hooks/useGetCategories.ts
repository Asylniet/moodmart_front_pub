import { useQuery } from '@tanstack/react-query'
import { categoriesAPI } from '@/services/categories'

export const useGetCategories = (enabled: boolean) => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: categoriesAPI.getAllCategories,
    enabled,
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnReconnect: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  })
}
