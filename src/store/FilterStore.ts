import { create } from 'zustand'
import { Tag } from '@/core/type/tag.type'
import { CheckBoxItem } from '@/components/widgets/CheckboxTree'

export type CheckableItem = Omit<CheckBoxItem, 'childItems'> & {
  checked: boolean
  childItems?: CheckableItem[]
}

const setCategoryChecked = (
  category: CheckableItem,
  checked: boolean,
  id: CheckableItem['id'],
): CheckableItem => {
  const newCategory = { ...category }
  if (category.id === id) {
    newCategory.checked = checked
    if (category.childItems && category.childItems.length > 0) {
      newCategory.childItems = category.childItems.map((subcategory) =>
        setCategoryChecked(subcategory, newCategory.checked, subcategory.id),
      )
    }

    return newCategory
  }

  if (category.childItems && category.childItems.length > 0) {
    newCategory.childItems = category.childItems.map((subcategory) =>
      setCategoryChecked(subcategory, !subcategory.checked, id),
    )

    newCategory.checked = newCategory.childItems.every(
      (subcategory) => subcategory.checked,
    )
  }

  return newCategory
}

interface FilterStore {
  categories: CheckableItem[]
  initialCategories: CheckableItem[]
  initCategories: (categories: CheckableItem[]) => void
  setCategories: (categories: CheckableItem[]) => void
  toggleCategory: (id: CheckableItem['id']) => void
  resetCategories: () => void
  priceRange: { min: number; max: number }
  setPriceRange: (priceRange: { min: number; max: number }) => void
  setMinPrice: (min: number) => void
  setMaxPrice: (max: number) => void
  resetPriceRange: () => void
  brands: CheckableItem[]
  initialBrands: CheckableItem[]
  initBrands: (brands: Tag[]) => void
  setBrands: (brands: CheckableItem[]) => void
  toggleBrand: (id: CheckableItem['id']) => void
  isInStockChecked: boolean
  setIsInStockChecked: (isInStockChecked: boolean) => void
  isWithDiscountChecked: boolean
  setIsWithDiscountChecked: (isWithDiscountChecked: boolean) => void
  isHitChecked: boolean
  setIsHitChecked: (isHitChecked: boolean) => void
  isNewChecked: boolean
  setIsNewChecked: (isNewChecked: boolean) => void
  resetBrands: () => void
  resetFilters: () => void
}

const useFilterStore = create<FilterStore>((set, getState) => ({
  categories: [],
  initialCategories: [],
  priceRange: { min: 0, max: 100000 },
  brands: [],
  initialBrands: [],
  setCategories: (categories) => set({ categories }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setMinPrice: (min) =>
    set((state) => ({ priceRange: { min, max: state.priceRange.max } })),
  setMaxPrice: (max) =>
    set((state) => ({ priceRange: { min: state.priceRange.min, max } })),
  setBrands: (brands) => set({ brands }),
  initBrands: (_brands) => {
    const brands = _brands.map((tag) => ({
      id: Number(tag.id),
      name: tag.name,
      checked: false,
    }))

    set(() => ({
      initialBrands: brands,
      brands: brands,
    }))
  },
  toggleBrand: (id) =>
    set((state) => ({
      brands: state.brands.map((brand) =>
        brand.id === id ? { ...brand, checked: !brand.checked } : brand,
      ),
    })),
  toggleCategory: (id) =>
    set((state) => ({
      categories: state.categories.map((category) =>
        setCategoryChecked(category, !category.checked, id),
      ),
    })),
  isInStockChecked: false,
  setIsInStockChecked: (isInStockChecked) =>
    set(() => ({
      isInStockChecked,
    })),
  isWithDiscountChecked: false,
  setIsWithDiscountChecked: (isWithDiscountChecked) =>
    set(() => ({
      isWithDiscountChecked,
    })),
  isHitChecked: false,
  setIsHitChecked: (isHitChecked) =>
    set(() => ({
      isHitChecked,
    })),
  isNewChecked: false,
  setIsNewChecked: (isNewChecked) =>
    set(() => ({
      isNewChecked,
    })),
  resetFilters: () =>
    set((state) => ({
      categories: state.initialCategories,
      priceRange: { min: 0, max: 100000 },
      brands: state.initialBrands,
      isWithDiscountChecked: false,
      isInStockChecked: false,
      isNewChecked: false,
      isHitChecked: false,
    })),
  resetCategories: () =>
    set((state) => ({
      categories: state.initialCategories,
    })),
  resetPriceRange: () =>
    set({
      priceRange: { min: 0, max: 100000 },
    }),
  resetBrands: () => set((state) => ({ brands: state.initialBrands })),
  initCategories: (categories) => {
    set(() => ({
      initialCategories: categories,
      categories: categories,
    }))
  },
}))

export default useFilterStore
