import { userAPI } from '@/services/user'
import { useQuery } from '@tanstack/react-query'

export const useGetProfile = (enabled: boolean) => {
  return useQuery({
    queryKey: ['profile'],
    queryFn: userAPI.getProfile,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: 2,
    throwOnError: true,
    enabled,
  })
}
