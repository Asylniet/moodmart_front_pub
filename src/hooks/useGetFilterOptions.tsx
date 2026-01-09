import CheckBoxTree from '@/components/widgets/CheckboxTree'
import PriceRange from '@/components/shared/PriceRange'
import BrandsFilter from '@/components/shared/BrandsFilter'
import useFilterStore from '@/store/FilterStore'
import { useRemoveQueryParams } from '@/hooks/useRemoveQueryParams'
import React from 'react'

type FilterOption = {
  initOpen: boolean
  name: string
  button: boolean
  unCheck?: () => void
  subtitle?: React.ReactNode
  children?: React.ReactNode
}

export const useGetFilterOptions = (
  selectedCategories: number[],
  selectedBrands: number[],
) => {
  const removeQueryParams = useRemoveQueryParams()
  const resetCategories = useFilterStore((state) => state.resetCategories)
  const resetPriceRange = useFilterStore((state) => state.resetPriceRange)
  const resetBrands = useFilterStore((state) => state.resetBrands)
  const isInStockChecked = useFilterStore((state) => state.isInStockChecked)
  const setIsInStockChecked = useFilterStore(
    (state) => state.setIsInStockChecked,
  )
  const isWithDiscountChecked = useFilterStore(
    (state) => state.isWithDiscountChecked,
  )
  const setIsWithDiscountChecked = useFilterStore(
    (state) => state.setIsWithDiscountChecked,
  )
  const isNewChecked = useFilterStore((state) => state.isNewChecked)
  const setIsNewChecked = useFilterStore((state) => state.setIsNewChecked)
  const isHitChecked = useFilterStore((state) => state.isHitChecked)
  const setIsHitChecked = useFilterStore((state) => state.setIsHitChecked)

  const categories = useFilterStore((state) => state.categories)
  const toggleCategory = useFilterStore((state) => state.toggleCategory)

  const priceRange = useFilterStore((state) => state.priceRange)

  const filterOptions: FilterOption[] = [
    {
      initOpen: false,
      name: 'категории',
      button: true,
      unCheck: () => {
        resetCategories()
        removeQueryParams(['category_id'])
      },
      subtitle: selectedCategories.length,
      children: (
        <CheckBoxTree
          items={categories}
          toggleItem={toggleCategory}
          selectedItems={selectedCategories}
          className="ml-7 text-18px space-y-2"
        />
      ),
    },
    {
      initOpen: true,
      name: 'цена',
      button: true,
      unCheck: () => {
        resetPriceRange()
        removeQueryParams(['cost_start', 'cost_end'])
      },
      subtitle: (
        <>
          {priceRange.min.toLocaleString('ru-RU')} -{' '}
          {priceRange.max.toLocaleString('ru-RU')}
        </>
      ),
      children: <PriceRange />,
    },
    {
      initOpen: false,
      name: 'бренды',
      button: true,
      unCheck: () => {
        resetBrands()
        removeQueryParams(['brandId'])
      },
      subtitle: selectedBrands.length,
      children: <BrandsFilter selectedBrands={selectedBrands} />,
    },
    {
      initOpen: true,
      name: 'прочее',
      button: true,
      unCheck: () => {
        setIsInStockChecked(false)
        setIsWithDiscountChecked(false)
        setIsNewChecked(false)
        setIsHitChecked(false)
      },
      children: (
        <div>
          <div className="category-item mt-3 first:mt-0">
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={isWithDiscountChecked}
                onChange={() =>
                  setIsWithDiscountChecked(!isWithDiscountChecked)
                }
                className="text-24px"
              />
              <p className="font-medium text-18px">Со скидкой</p>
            </label>
          </div>
          <div className="category-item mt-3 first:mt-0">
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={isInStockChecked}
                onChange={() => setIsInStockChecked(!isInStockChecked)}
                className="text-24px"
              />
              <p className="font-medium text-18px">В наличии</p>
            </label>
          </div>
          <div className="category-item mt-3 first:mt-0">
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={isNewChecked}
                onChange={() => setIsNewChecked(!isNewChecked)}
                className="text-24px"
              />
              <p className="font-medium text-18px">Новинки</p>
            </label>
          </div>
          <div className="category-item mt-3 first:mt-0">
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={isHitChecked}
                onChange={() => setIsHitChecked(!isHitChecked)}
                className="text-24px"
              />
              <p className="font-medium text-18px">Хиты</p>
            </label>
          </div>
        </div>
      ),
    },
  ] as const

  return filterOptions
}
