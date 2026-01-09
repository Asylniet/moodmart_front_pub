import { useRemoveQueryParams } from '@/hooks/useRemoveQueryParams'
import useFilterStore from '@/store/FilterStore'
import { usePathname, useRouter } from 'next/navigation'

export const useFilterDrawer = (
  toggleDrawer: () => void,
  selectedCategories: number[],
  selectedBrands: number[],
) => {
  const removeQueryParams = useRemoveQueryParams()
  const resetFilters = useFilterStore((state) => state.resetFilters)
  const priceRange = useFilterStore((state) => state.priceRange)
  const isInStockChecked = useFilterStore((state) => state.isInStockChecked)
  const isWithDiscountChecked = useFilterStore(
    (state) => state.isWithDiscountChecked,
  )
  const isNewChecked = useFilterStore((state) => state.isNewChecked)
  const isHitChecked = useFilterStore((state) => state.isHitChecked)

  const router = useRouter()
  const pathname = usePathname()

  const handleResetAllFilters = () => {
    resetFilters()
    removeQueryParams(
      [
        'category_id',
        'cost_start',
        'cost_end',
        'brandId',
        'in_stock',
        'with_discount',
        'is_new',
        'is_hit',
      ],
      true,
    )
    toggleDrawer()
  }

  const handleApply = () => {
    const queryParams = removeQueryParams(
      [
        'category_id',
        'cost_start',
        'cost_end',
        'brandId',
        'in_stock',
        'with_discount',
        'is_new',
        'is_hit',
      ],
      false,
    )

    if (selectedCategories.length > 0)
      queryParams.set('category_id', selectedCategories.join(','))
    if (selectedBrands.length > 0)
      queryParams.set('brandId', selectedBrands.join(','))
    if (priceRange.min) queryParams.set('cost_start', priceRange.min.toString())
    if (priceRange.max) queryParams.set('cost_end', priceRange.max.toString())
    if (isInStockChecked) queryParams.set('in_stock', '1')
    if (isWithDiscountChecked) queryParams.set('with_discount', '1')
    if (isNewChecked) queryParams.set('is_new', '1')
    if (isHitChecked) queryParams.set('is_hit', '1')

    const newQueryString = queryParams.toString()
    router.push(`${pathname}?${newQueryString}`)
    toggleDrawer()
  }

  return { handleResetAllFilters, handleApply }
}
