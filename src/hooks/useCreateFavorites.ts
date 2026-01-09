import { useMutation, useQueryClient } from '@tanstack/react-query'
import { favoriteAPI } from '@/services/favorite'
import useFavoriteStore from '@/store/favorite'
import { Favorite } from '@/core/type/favorite.type'

export const useCreateFavorite = () => {
  const { addFavorite } = useFavoriteStore()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: favoriteAPI.addFavorite,
    onSuccess: (data) => {
      addFavorite(data)
      queryClient.setQueryData(['favorite_items'], (input: Favorite[]) => [
        ...input,
        data.item,
      ])
    },
  })
}
