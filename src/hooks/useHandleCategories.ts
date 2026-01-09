import useFilterStore from '@/store/FilterStore'
import { useGetCategories } from '@/hooks/useGetCategories'
import { useCategoryProvider } from '@/providers/CategoryProvider'

export const useHandleCategories = () => {
  const categories = useFilterStore((state) => state.categories)
  const selectedCategories = categories
    .flatMap((category) => [
      category,
      ...(category.childItems || []).flatMap((child) => [
        child,
        ...(child.childItems || []),
      ]),
    ])
    .filter((category) => category.checked)
    .map((category) => category.id)

  const data = useCategoryProvider().categories

  return { categories: data, selectedCategories }
}
