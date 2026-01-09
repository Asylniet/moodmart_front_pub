'use client'
import React, { useState, useEffect } from 'react'
import Banner from '@/components/widgets/Banner'
import Breadcrumb from '@/components/shared/Breadcrumb'
import { ProductResponse } from '@/core/type/product.type'
import ProductsInfiniteList from '@/components/widgets/ProductsInfiniteList'
import { useSearchParams } from 'next/navigation'
import { useCategoryProvider } from '@/providers/CategoryProvider'
import { useHandleBrands } from '@/hooks/useHandleBrands'
import { capitalize } from '@/utils/string'
import { Category } from '@/core/type/category.type'
import { Tag } from '@/core/type/tag.type'

type CatalogPageProps = {
  initialProducts: ProductResponse
  searchParams: {
    q?: string
    category_id?: string
    brandId?: string
    category?: string
    brand?: string
    sortby?: string
    cost_start?: number
    cost_end?: number
    in_stock?: boolean
    with_discount?: boolean
    is_new?: boolean
    is_hit?: boolean
  }
}

const getCatalogTitle = ({
  categoryIds,
  brandIds,
  categories,
  brands,
}: {
  categoryIds: number[] | undefined
  brandIds: string[] | undefined
  categories: Category[]
  brands: Tag[] | undefined
}) => {
  if (categoryIds && brandIds) {
    return 'Каталог'
  }

  if (categoryIds && categoryIds.length === 1) {
    const category = categories.find(
      (category) => category.id === categoryIds[0],
    )

    if (category) return category.name
  }

  if (brandIds && brandIds.length === 1) {
    if (brands) {
      const brand = brands.find((brand) => brand.id === parseInt(brandIds[0]))
      if (brand) return brand.name
    }
  }

  return 'Каталог'
}

const getCatalogImage = ({
  categoryIds,
  categories,
}: {
  categoryIds: number[] | undefined
  categories: Category[]
}) => {
  if (categoryIds && categoryIds.length === 1) {
    const category = categories.find(
      (category) => category.id === categoryIds[0],
    )

    if (category && category.photo) return category.photo
  }

  return '/images/skincare.jpg'
}

const CatalogPage: React.FC<CatalogPageProps> = ({
  initialProducts,
  searchParams,
}) => {
  const categories = useCategoryProvider().categories
  const { brands } = useHandleBrands()

  const [categoryId, setCategoryId] = useState<number[] | undefined>(
    searchParams.category_id
      ? searchParams.category_id.split(',').map((id) => parseInt(id, 10))
      : undefined,
  )
  const [brandId, setBrandId] = useState<string[] | undefined>(
    searchParams.brandId ? searchParams.brandId.split(',') : undefined,
  )

  useEffect(() => {
    if (searchParams.category_id) {
      setCategoryId(
        searchParams.category_id.split(',').map((id) => parseInt(id, 10)),
      )
    } else {
      setCategoryId(undefined)
    }

    if (searchParams.brandId) {
      setBrandId(searchParams.brandId.split(','))
    } else {
      setBrandId(undefined)
    }
  }, [searchParams])

  const catalogTitle = getCatalogTitle({
    categoryIds: categoryId,
    brandIds: brandId,
    categories,
    brands,
  })

  const catalogImage = getCatalogImage({ categoryIds: categoryId, categories })

  const searchParamsHook = useSearchParams()

  const query: Record<string, string | number> = {}
  searchParamsHook.forEach((value, key) => {
    if (key !== 'q') {
      if (value.includes(',')) {
        query[key] = value.split(',').join(',')
      } else {
        query[key] = value.toString()
      }
    }
  })

  return (
    <div>
      <Banner overlay image={catalogImage} title={capitalize(catalogTitle)} />
      <div className="mt-8 px-2 sm:px-4 md:px-5 lg:px-10 xl:px-20">
        <Breadcrumb />
        {/*<CatalogSlider categories={categories} />*/}
        <ProductsInfiniteList
          search={searchParams.q}
          products={initialProducts}
          category_id={categoryId}
          brand_id={brandId}
          query={query}
          cost_end={searchParams.cost_end}
          cost_start={searchParams.cost_start}
          sortby={searchParams.sortby}
          inStock={searchParams.in_stock}
          withDiscount={searchParams.with_discount}
          is_new={searchParams.is_new}
          is_hit={searchParams.is_hit}
        />
      </div>
    </div>
  )
}

export default CatalogPage
