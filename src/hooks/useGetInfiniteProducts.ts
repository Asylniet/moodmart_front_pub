import { useInfiniteQuery } from '@tanstack/react-query'
import { productsAPI } from '@/services/product'
import { ProductResponse } from '@/core/type/product.type'
import { getPageNumber } from '@/utils/getPageNumber'

export const useGetInfiniteProducts = (
  initialData: ProductResponse,
  search?: string,
  category_id?: number[],
  brand_id?: string[],
  sortby?: string,
  cost_start?: number,
  cost_end?: number,
  query?: Record<string, string | number>,
  in_stock?: boolean,
  with_discount?: boolean,
  is_hit?: boolean,
  is_new?: boolean,
) => {
  return useInfiniteQuery<ProductResponse, Error>({
    queryKey: [
      'products',
      search,
      category_id,
      brand_id,
      sortby,
      cost_end,
      cost_start,
      query,
      in_stock,
      with_discount,
      is_hit,
      is_new,
    ],
    queryFn: async ({ pageParam = 1 }) => {
      return await productsAPI.getAllProducts({
        page: pageParam as number,
        name: search,
        category_ids: category_id,
        tags_id: brand_id,
        sortby,
        cost_start,
        cost_end,
        in_stock,
        with_discount,
        is_hit,
        is_new,
        ...query,
      })
    },
    initialData: { pages: [initialData], pageParams: [1] },
    initialPageParam: 1,
    getPreviousPageParam: (firstPage) =>
      getPageNumber({ url: firstPage.previous }),
    getNextPageParam: (lastPage, pages) => {
      const nextPage = getPageNumber({ url: lastPage.next })
      return nextPage ? nextPage : undefined
    },
    staleTime: Infinity,
  })
}
