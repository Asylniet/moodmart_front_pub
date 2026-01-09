import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import useFilterStore, { CheckableItem } from '@/store/FilterStore'
import { Category } from '@/core/type/category.type'
import { Tag } from '@/core/type/tag.type'

type SyncFilterOptionsProps = {
  brandsSucces: boolean
  categories?: Category[]
  brands?: Tag[]
}

const categoryToCheckableItem = (
  category: Category,
  categoryIds: Category['id'][],
): CheckableItem => {
  const isChecked = categoryIds.includes(category.id)
  return {
    name: category.name,
    id: category.id,
    checked: isChecked,
    childItems: category.subcategories?.map((subcategory) =>
      categoryToCheckableItem(subcategory, categoryIds),
    ),
  }
}

export const useSyncFilterOptions = (params: SyncFilterOptionsProps) => {
  const { brandsSucces, categories, brands } = params

  const searchParams = useSearchParams()
  const setCategories = useFilterStore((state) => state.setCategories)
  const setPriceRange = useFilterStore((state) => state.setPriceRange)
  const initCategories = useFilterStore((state) => state.initCategories)
  const initBrands = useFilterStore((state) => state.initBrands)
  const setBrands = useFilterStore((state) => state.setBrands)
  const setIsWithDiscountChecked = useFilterStore(
    (state) => state.setIsWithDiscountChecked,
  )
  const setIsInStockChecked = useFilterStore(
    (state) => state.setIsInStockChecked,
  )
  const setIsNewChecked = useFilterStore((state) => state.setIsNewChecked)
  const setIsHitChecked = useFilterStore((state) => state.setIsHitChecked)

  const syncFilterOptions = useCallback(() => {
    const queryParams = new URLSearchParams(searchParams.toString())

    if (categories) {
      const categoryIds = queryParams.get('category_id')?.split(',') || []
      setCategories(
        categories.map((category) =>
          categoryToCheckableItem(category, categoryIds.map(Number)),
        ),
      )
    }

    const costStart = queryParams.get('cost_start')
    const costEnd = queryParams.get('cost_end')
    if (costStart && costEnd) {
      setPriceRange({
        min: parseInt(costStart, 10),
        max: parseInt(costEnd, 10),
      })
    }

    if (brands) {
      const brandIds = queryParams.get('brandId')?.split(',') || []
      setBrands(
        brands.map((brand) => ({
          name: brand.name,
          id: Number(brand.id),
          checked: brandIds.includes(brand.id.toString()),
        })),
      )
    }

    const inStock = queryParams.get('in_stock')
    if (inStock) {
      setIsInStockChecked(true)
    }

    const withDiscount = queryParams.get('with_discount')
    if (withDiscount) {
      setIsWithDiscountChecked(true)
    }

    const isNew = queryParams.get('is_new')
    if (isNew) {
      setIsNewChecked(true)
    }

    const isHit = queryParams.get('is_hit')
    if (isHit) {
      setIsHitChecked(true)
    }
  }, [
    searchParams,
    categories,
    brands,
    setCategories,
    setPriceRange,
    setBrands,
    setIsInStockChecked,
    setIsWithDiscountChecked,
    setIsNewChecked,
    setIsHitChecked,
  ])

  useEffect(() => {
    if (brands) {
      initBrands(brands)
      syncFilterOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandsSucces])

  useEffect(() => {
    if (categories) {
      const chekableItems = categories.map((category) =>
        categoryToCheckableItem(category, []),
      )
      initCategories(chekableItems)
      syncFilterOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories])
}
