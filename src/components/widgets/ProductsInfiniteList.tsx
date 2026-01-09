'use client'
import React from 'react'
import Filters from '@/components/widgets/Filters'
import { ProductCard } from '@/components/widgets/ProductCard'
import Button from '@/components/shared/Button'
import { useGetInfiniteProducts } from '@/hooks/useGetInfiniteProducts'
import useIntersectionObserver from '@/hooks/useIntersectionObserver'
import { ProductResponse } from '@/core/type/product.type'

type ProductsInfiniteListProps = {
  products: ProductResponse
  search?: string
  category_id?: number[]
  brand_id?: string[]
  sortby?: string
  cost_start?: number
  cost_end?: number
  query?: Record<string, string | number>
  inStock?: boolean
  withDiscount?: boolean
  showFilter?: boolean
  is_hit?: boolean
  is_new?: boolean
}

const ProductsInfiniteList: React.FC<ProductsInfiniteListProps> = ({
  showFilter = true,
  products,
  search,
  category_id,
  brand_id,
  sortby,
  cost_start,
  cost_end,
  query,
  inStock,
  withDiscount,
  is_hit,
  is_new,
}) => {
  const {
    data,
    status,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useGetInfiniteProducts(
    products,
    search,
    category_id,
    brand_id,
    sortby,
    cost_start,
    cost_end,
    query,
    inStock,
    withDiscount,
    is_hit,
    is_new,
  )

  const isSomeFilterApplied = [
    category_id?.length,
    brand_id?.length,
    cost_start,
    cost_end,
    inStock,
    withDiscount,
    is_hit,
    is_new,
  ].some((val) => Boolean(val))

  const { ref } = useIntersectionObserver<HTMLButtonElement>({
    onEnterView: () => !isFetchingNextPage && fetchNextPage(),
  })

  if (!data.pages || data.pages.length === 0) {
    return (
      <div className="text-20px mt-10">
        Ничего не найдено.
        {search && ' Попробуйте изменить запрос и мы поищем ещё раз.'}
      </div>
    )
  }

  const quantity = data?.pages?.[0].count

  return (
    <div>
      {search && (
        <div className="flex items-center flex-wrap mt-4">
          <p className="text-lg">Результаты по запросу:</p>
          <h2 className="text-xl font-bold">{search}</h2>
        </div>
      )}

      {status === 'error' && <p>Error: {error.message}</p>}
      {status === 'success' && (
        <>
          {showFilter && (
            <Filters
              areFiltersApplied={isSomeFilterApplied}
              className="mt-8"
              quantity={quantity}
            />
          )}

          <div className="grid gap-8 justify-center my-10 min-[400px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {data?.pages.map((page, index) => (
              <React.Fragment key={index}>
                {page.results.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    type="horizontal"
                  />
                ))}
              </React.Fragment>
            ))}
            {isFetchingNextPage && (
              <>
                {new Array(5).fill(0).map(() => (
                  <ProductCard
                    key={Math.random()}
                    loading={true}
                    type="horizontal"
                  />
                ))}
              </>
            )}
          </div>
          <Button
            ref={ref}
            className="my-4 mx-auto w-fit"
            disabled={isFetchingNextPage || !hasNextPage}
            onClick={() => fetchNextPage()}
          >
            {isFetchingNextPage
              ? 'Загрузка...'
              : hasNextPage
                ? 'Загрузить еще'
                : 'Больше нет товаров'}
          </Button>
        </>
      )}
    </div>
  )
}

export default ProductsInfiniteList
