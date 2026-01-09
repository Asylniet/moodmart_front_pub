import { useQuery } from '@tanstack/react-query'
import { tagsAPI } from '@/services/brand'

export const useGetBrands = (enabled: boolean) => {
  return useQuery({
    queryKey: ['brands'],
    queryFn: tagsAPI.getAllBrands,
    enabled,
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnReconnect: false,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  })
}
