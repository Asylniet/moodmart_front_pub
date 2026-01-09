import React, { Suspense } from 'react'
import { productsAPI } from '@/services/product'
import CatalogPage from '@/app/(with-layout)/catalog/CatalogPage'
import { ProductResponse } from '@/core/type/product.type'

type PageProps = {
  searchParams: {
    q?: string
    category_id?: string
    brandId?: string
    sortby?: string
    cost_start?: number
    cost_end?: number
    in_stock?: boolean
    with_discount?: boolean
    is_new?: boolean
    is_hit?: boolean
  }
}

const CatalogPageServer = async ({ searchParams }: PageProps) => {
  const search = searchParams.q as string
  const category_ids = searchParams.category_id
    ? searchParams.category_id.split(',').map((id) => parseInt(id, 10))
    : undefined

  const cost_start = searchParams.cost_start
    ? searchParams.cost_start
    : undefined
  const cost_end = searchParams.cost_end ? searchParams.cost_end : undefined
  const tags_id = searchParams.brandId
    ? searchParams.brandId.split(',')
    : undefined

  const sortBy = searchParams.sortby ? searchParams.sortby : '+updated_at'

  const products: ProductResponse = await productsAPI.getAllProducts({
    name: search,
    category_ids,
    tags_id,
    page: 1,
    sortby: sortBy,
    cost_start: cost_start,
    cost_end: cost_end,
    in_stock: searchParams.in_stock,
    with_discount: searchParams.with_discount,
    is_new: searchParams.is_new,
    is_hit: searchParams.is_hit,
  })

  return (
    <Suspense
      key={`${category_ids}-${tags_id}-${sortBy}`}
      fallback={<div>Loading...</div>}
    >
      <CatalogPage initialProducts={products} searchParams={searchParams} />
    </Suspense>
  )
}

export default CatalogPageServer

export const revalidate = 300
