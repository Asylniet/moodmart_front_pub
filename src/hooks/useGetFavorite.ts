import { useQueries } from '@tanstack/react-query'
import { productsAPI } from '@/services/product'
import { Product } from '@/core/type/product.type'
import useFavoriteStore from '@/store/favorite'

export const useGetFavorite = () => {
  const { favorites } = useFavoriteStore()

  const ids = favorites.map((item) => item.id)

  const combinedQueries = useQueries({
    queries: ids.map((id) => ({
      queryKey: ['items', id],
      queryFn: () => productsAPI.findProductById(id),
    })),
    combine: (results) => {
      return {
        data: results.map((result) => result.data).filter(Boolean) as Product[],
        isLoading: results.some((result) => result.isLoading),
        isError: results.some((result) => result.isError),
      }
    },
  })

  return combinedQueries
}
