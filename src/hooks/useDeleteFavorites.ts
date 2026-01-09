import { useMutation, useQueryClient } from '@tanstack/react-query'
import { favoriteAPI } from '@/services/favorite'
import useFavoriteStore from '@/store/favorite'
import { Favorite } from '@/core/type/favorite.type'
import { useAuth } from '@/providers/AuthProvider'

export const useDeleteFavorite = () => {
  const { removeFavorite, addUnsyncedDeletion } = useFavoriteStore()
  const { status } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (productId: Favorite['id']) => {
      try {
        if (status === 'authenticated') {
          await favoriteAPI.removeFavorite(productId)
        } else {
          addUnsyncedDeletion(productId)
        }
        removeFavorite(productId)
        return productId
      } catch (error) {
        console.error('Failed to remove favorite:', error)
        throw error
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorite_items'] })
    },
  })
}
