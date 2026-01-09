import { useQuery } from '@tanstack/react-query'
import { favoriteAPI } from '@/services/favorite'
import { useAuth } from '@/providers/AuthProvider'

export const useGetFavorites = () => {
  const { status: authStatus } = useAuth()

  return useQuery({
    queryKey: ['favorite_items'],
    queryFn: favoriteAPI.getFavorites,
    enabled: authStatus === 'authenticated',
  })
}
