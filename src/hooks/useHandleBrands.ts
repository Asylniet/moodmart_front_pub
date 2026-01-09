import useFilterStore from '@/store/FilterStore'
import { useGetBrands } from '@/hooks/useGetBrands'

export const useHandleBrands = () => {
  const brands = useFilterStore((state) => state.brands)
  const selectedBrands = brands
    .filter((brand) => brand.checked)
    .map((brand) => brand.id)

  const { data, isSuccess } = useGetBrands(!brands || brands.length === 0)

  return { brands: data, isSuccess, selectedBrands }
}
